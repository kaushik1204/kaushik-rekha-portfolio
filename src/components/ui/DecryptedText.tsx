import { useEffect, useState } from 'react';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

interface DecryptedTextProps {
  texts: string[];
  holdMs?: number;
  className?: string;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/_-+';

/**
 * Cycling scramble/reveal text (pattern adapted from React Bits).
 * Immediately displays crisp text under prefers-reduced-motion.
 */
export function DecryptedText({ texts, holdMs = 2800, className }: DecryptedTextProps) {
  const { reducedMotion } = useDeviceCapability();
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(texts[0] ?? '');

  useEffect(() => {
    if (texts.length === 0) return;
    if (reducedMotion) {
      setDisplay(texts[0]);
      return;
    }

    const target = texts[index % texts.length];
    let frame = 0;
    let intervalId: number | undefined;
    let timeoutId: number | undefined;

    intervalId = window.setInterval(() => {
      frame += 1;
      const resolved = Math.floor(frame * 1.4);
      const next = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < resolved) return target[idx];
          return CHARS[(idx * 7 + frame * 3) % CHARS.length];
        })
        .join('');
      setDisplay(next);

      if (resolved >= target.length) {
        window.clearInterval(intervalId);
        setDisplay(target);
        timeoutId = window.setTimeout(() => {
          setIndex((prev) => (prev + 1) % texts.length);
        }, holdMs);
      }
    }, 28);

    return () => {
      if (intervalId) window.clearInterval(intervalId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [index, texts, holdMs, reducedMotion]);

  return (
    <span className={className} aria-live="polite">
      {display}
    </span>
  );
}
