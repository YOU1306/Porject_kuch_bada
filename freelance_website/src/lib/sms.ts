import twilio from 'twilio';
import { prisma } from './prisma';

// Initialize but handle missing keys gracefully for development
let twilioClient: twilio.Twilio | null = null;

try {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  if (accountSid && authToken) {
    twilioClient = twilio(accountSid, authToken);
  }
} catch (error) {
  console.warn('Failed to initialize Twilio client:', error);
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
      console.warn('Could not contact DB for SiteSetting testMode override.', dbError);
    }

    let finalTo = to;
    let finalMessage = message;

    if (isTestModeActive) {
      console.log('TEST MODE ACTIVE - Routing SMS to developer number');
      finalTo = '7827160351';
      finalMessage = `[TEST MODE] Intended for ${to}: ${message}`;
    }

    // Attempt to dispatch
    if (!twilioClient) {
      console.log(`[SMS STUB] To: ${finalTo}`);
      console.log(`[SMS STUB] Body: ${finalMessage}`);
      return { success: true, stub: true };
    }

    const fromNumber = process.env.TWILIO_PHONE_NUMBER;
    if (!fromNumber) {
      console.warn('TWILIO_PHONE_NUMBER is not set, skipping actual send.');
      return { success: false, error: 'TWILIO_PHONE_NUMBER missing' };
    }

    const result = await twilioClient.messages.create({
      body: finalMessage,
      from: fromNumber,
      to: finalTo,
    });

    console.log(`SMS dispatched payload SID: ${result.sid}`);
    return { success: true, data: result, isTestMode: isTestModeActive };

  } catch (err) {
    console.error('Error sending SMS:', err);
    return { success: false, error: err };
  }
}
