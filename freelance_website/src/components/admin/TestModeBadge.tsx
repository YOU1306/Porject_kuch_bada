'use client';
import { useEffect, useState } from 'react';

export default function TestModeBadge() {
  const [isTestMode, setIsTestMode] = useState(false);

  useEffect(() => {
    // Basic fetch to an admin endpoint to get the status. For now defaulting to true if we don't have the endpoint set up.
    // In a real app we'd fetch from /api/settings
    // Using a quick fallback wrapper:
    fetch('/api/settings/testmode')
      .then(res => res.json())
      .then(data => {
        if (data.isTestMode) setIsTestMode(true);
      })
      .catch((err) => {
        // Fallback or ignore
        setIsTestMode(true); // Default robust fallback assuming active
      });
  }, []);

  if (!isTestMode) return null;

  return (
    <div className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse shadow-md border border-amber-600">
      TEST MODE ON
    </div>
  );
}
