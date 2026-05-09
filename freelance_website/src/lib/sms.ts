import twilio from 'twilio';
import { prisma } from './prisma';
import { logger, logError } from './logger';
import { smsConfig } from './config';

// Initialize but handle missing keys gracefully for development
let twilioClient: twilio.Twilio | null = null;

try {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  if (accountSid && authToken) {
    twilioClient = twilio(accountSid, authToken);
  }
} catch (error) {
  logger.warn({ context: 'sms_init', message: 'Failed to initialize Twilio client', error });
}

export async function sendSms({ to, message }: { to: string; message: string }) {
  try {
    // 1. Check Global Test Mode Constraints
    let isTestModeActive = process.env.TEST_MODE === 'true';

    // Verify DB override if available
    try {
      const settings = await prisma.siteSetting.findFirst();
      if (settings?.testMode !== undefined) {
        isTestModeActive = settings.testMode;
      }
    } catch (dbError) {
      logger.warn({ context: 'sms_send', message: 'Could not contact DB for SiteSetting testMode override', error: dbError });
    }

    let finalTo = to;
    let finalMessage = message;

    if (isTestModeActive) {
      logger.info({ context: 'sms_send', message: 'TEST MODE ACTIVE - Routing SMS to test recipient' });
      finalTo = smsConfig.testModeRecipient();
      finalMessage = `[TEST MODE] Intended for ${to}: ${message}`;
    }

    // Attempt to dispatch
    if (!twilioClient) {
      logger.info({ context: 'sms_send', message: `[SMS STUB] To: ${finalTo}, Body: ${finalMessage}` });
      return { success: true, stub: true, isTestMode: isTestModeActive, finalTo };
    }

    const fromNumber = process.env.TWILIO_PHONE_NUMBER;
    if (!fromNumber) {
      logger.info({ context: 'sms_send', message: 'TWILIO_PHONE_NUMBER is not set, skipping actual send.' });
      return { success: false, error: 'TWILIO_PHONE_NUMBER missing' };
    }

    const result = await twilioClient.messages.create({
      body: finalMessage,
      from: fromNumber,
      to: finalTo,
    });

    logger.info({ context: 'sms_send', message: 'SMS sent successfully', to: finalTo });
    return { success: true, data: result, isTestMode: isTestModeActive, finalTo };

  } catch (err) {
    logError(err, { to, message, context: 'sms_send' });
    return { success: false, error: err };
  }
}
