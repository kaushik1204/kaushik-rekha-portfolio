import { useEffect, useState } from 'react';

export interface DeviceCapability {
  reducedMotion: boolean;
  isTouch: boolean;
  isWeakDevice: boolean;
  supportsWebGL: boolean;
  enableHeavyEffects: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

function detectWeakDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4) return true;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4) return true;
  return false;
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>(() => {
    if (typeof window === 'undefined') {
      return {
        reducedMotion: false,
        isTouch: false,
        isWeakDevice: false,
        supportsWebGL: false,
        enableHeavyEffects: false,
      };
    }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const isTouch = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    const isWeakDevice = detectWeakDevice();
    const supportsWebGL = detectWebGL();
    return {
      reducedMotion,
      isTouch,
      isWeakDevice,
      supportsWebGL,
      enableHeavyEffects: !reducedMotion && !isWeakDevice && supportsWebGL,
    };
  });

  useEffect(() => {
    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia?.('(pointer: coarse)');

    const update = () => {
      const reducedMotion = motionMq?.matches ?? false;
      const isTouch = pointerMq?.matches ?? false;
      const isWeakDevice = detectWeakDevice();
      const supportsWebGL = detectWebGL();
      setCapability({
        reducedMotion,
        isTouch,
        isWeakDevice,
        supportsWebGL,
        enableHeavyEffects: !reducedMotion && !isWeakDevice && supportsWebGL,
      });
    };

    motionMq?.addEventListener('change', update);
    pointerMq?.addEventListener('change', update);
    return () => {
      motionMq?.removeEventListener('change', update);
      pointerMq?.removeEventListener('change', update);
    };
  }, []);

  return capability;
}
