import { useState } from 'react';

export type DeviceOS = 'ios' | 'android' | 'other';

function detectDeviceOS(): DeviceOS {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'other';
  }

  const userAgent = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/.test(userAgent)) {
    return 'ios';
  }

  if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) {
    return 'ios';
  }

  if (/Android/i.test(userAgent)) {
    return 'android';
  }

  return 'other';
}

export function useDeviceOS(): 'ios' | 'android' | 'other' {
  const [os] = useState<'ios' | 'android' | 'other'>(detectDeviceOS);
  return os;
}
