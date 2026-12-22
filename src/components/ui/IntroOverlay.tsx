import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const INTRO_STORAGE_KEY = 'kr-intro-seen';
const TARGET_TEXT = 'KAUSHIK REKHA';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_';

interface IntroOverlayProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export function shouldShowIntro(isHomeRoute: boolean): boolean {
  if (!isHomeRoute || typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // ignore storage restriction
  }
}

/**
 * Full-screen ~2s opening intro animation (Framer Motion only, zero extra deps).
 * - Renders over the live page so initial loading is never delayed.
 * - Shows once per browser session via sessionStorage.
 * - Immediately skipped on reduced motion, click, key press, or scroll.
 */
export function IntroOverlay({ onRevealStart, onComplete }: IntroOverlayProps) {
  const [phase, setPhase] = useState<'reveal' | 'split'>('reveal');
  const [chars, setChars] = useState<{ ch: string; locked: boolean }[]>(() =>
    TARGET_TEXT.split('').map((ch) => ({ ch: ch === ' ' ? ' ' : '', locked: ch === ' ' }))
  );
  const [drawLine, setDrawLine] = useState(false);

  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  const exitedRef = useRef(false);
  const finishedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const intervalRef = useRef<number>(0);

  const clearScheduled = useCallback(() => {
    window.clearInterval(intervalRef.current);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishImmediately = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    markIntroSeen();
    clearScheduled();
    onRevealStartRef.current();
    onCompleteRef.current();
  }, [clearScheduled]);

  // Sequence: 0–0.86s scramble reveal -> 0.70–1.18s cyan line -> 1.32–2.00s split reveal
  useEffect(() => {
    exitedRef.current = false;
    finishedRef.current = false;
    timersRef.current = [];
    markIntroSeen();

    const start = performance.now();
    const totalRevealMs = 860;
    const perCharDelay = 52;
    const lockDuration = 220;

    intervalRef.current = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const tick = Math.floor(elapsed / 32);

      const next = TARGET_TEXT.split('').map((targetChar, idx) => {
        if (targetChar === ' ') return { ch: ' ', locked: true };
        const charStart = idx * perCharDelay;
        if (elapsed < charStart) {
          return { ch: '', locked: false };
        }
        if (elapsed >= charStart + lockDuration) {
          return { ch: targetChar, locked: true };
        }
        const randChar = SCRAMBLE_CHARS[(idx * 11 + tick * 7) % SCRAMBLE_CHARS.length];
        return { ch: randChar, locked: false };
      });

      setChars(next);

      if (elapsed >= totalRevealMs) {
        window.clearInterval(intervalRef.current);
        setChars(TARGET_TEXT.split('').map((ch) => ({ ch, locked: true })));
      }
    }, 32);

    const lineTimer = window.setTimeout(() => setDrawLine(true), 700);
    const splitTimer = window.setTimeout(() => {
      if (exitedRef.current || finishedRef.current) return;
      exitedRef.current = true;
      setPhase('split');
      onRevealStartRef.current();
      const doneId = window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onCompleteRef.current();
        }
      }, 680);
      timersRef.current.push(doneId);
    }, 1320);

    timersRef.current.push(lineTimer, splitTimer);

    return () => {
      clearScheduled();
    };
  }, [clearScheduled]);

  // Skip immediately on click, key press, or scroll
  useEffect(() => {
    const onSkip = () => finishImmediately();

    window.addEventListener('keydown', onSkip, { once: true });
    window.addEventListener('wheel', onSkip, { passive: true, once: true });
    window.addEventListener('touchmove', onSkip, { passive: true, once: true });

    return () => {
      window.removeEventListener('keydown', onSkip);
      window.removeEventListener('wheel', onSkip);
      window.removeEventListener('touchmove', onSkip);
    };
  }, [finishImmediately]);

  return (
    <div
      aria-hidden="true"
      onClick={finishImmediately}
      className={
        phase === 'split'
          ? 'pointer-events-none fixed inset-0 z-[120] select-none overflow-hidden'
          : 'fixed inset-0 z-[120] cursor-pointer select-none overflow-hidden'
      }
    >
      {/* Top split curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: phase === 'split' ? '-100%' : '0%' }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#09090B]"
      />

      {/* Bottom split curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: phase === 'split' ? '100%' : '0%' }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#09090B]"
      />

      {/* Center name & cyan line seam */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center px-5">
        <motion.div
          animate={
            phase === 'split'
              ? { opacity: 0, y: -14, scale: 0.985 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <div className="font-mono text-[clamp(1.35rem,6.6vw,4rem)] font-semibold leading-none tracking-[0.12em] whitespace-nowrap sm:tracking-[0.2em]">
            {TARGET_TEXT.split('').map((targetChar, idx) => {
              const state = chars[idx];
              if (targetChar === ' ') {
                return (
                  <span key={idx} className="inline-block w-[0.42em]">
                    {' '}
                  </span>
                );
              }
              return (
                <span
                  key={idx}
                  className={
                    !state?.ch
                      ? 'inline-block w-[0.74em] text-center opacity-0'
                      : state.locked
                        ? 'inline-block w-[0.74em] text-center text-[#FAFAFA] transition-colors duration-150'
                        : 'inline-block w-[0.74em] text-center text-[#22D3EE]'
                  }
                >
                  {state?.ch || targetChar}
                </span>
              );
            })}
          </div>

          {/* Thin cyan underline that draws left-to-right */}
          <div className="relative mt-4 h-px w-full max-w-[min(86vw,34rem)] overflow-hidden bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: drawLine ? 1 : 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-[#22D3EE]/60 via-[#22D3EE] to-[#818CF8]/70 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'split' ? 0 : 0.45 }}
          transition={{ duration: 0.25 }}
          className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400"
        >
          Click, press any key, or scroll to skip
        </motion.p>
      </div>
    </div>
  );
}
