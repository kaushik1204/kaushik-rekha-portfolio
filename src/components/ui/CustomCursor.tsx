import { useEffect, useRef } from 'react';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

/**
 * Unobtrusive ambient cursor ring.
 * - Never hides the native cursor (`cursor: none` is avoided).
 * - Never uses `mix-blend-difference` so text contrast is never obscured.
 * - Zero React re-renders per mousemove; single RAF loop with compositor `transform`.
 * - Automatically disabled on touch devices, weak hardware, and reduced-motion.
 */
export function CustomCursor() {
  const { isTouch, reducedMotion, isWeakDevice } = useDeviceCapability();
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isTouch || reducedMotion || isWeakDevice) return;
    const ring = ringRef.current;
    if (!ring) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      scale += (targetScale - scale) * 0.2;
      ring.style.transform = `translate3d(${currentX - 13}px, ${currentY - 13}px, 0) scale(${scale.toFixed(3)})`;
      rafId = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        ring.style.opacity = '1';
      }
      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest('a, button, input, textarea, [role="tab"], [role="button"]')
      );
      targetScale = interactive ? 1.45 : 1;
      ring.style.borderColor = interactive ? 'var(--accent)' : 'var(--border-strong)';
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
    };

    const onDown = () => {
      targetScale = 0.86;
    };

    const onUp = () => {
      targetScale = 1;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [isTouch, reducedMotion, isWeakDevice]);

  if (isTouch || reducedMotion || isWeakDevice) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[80] h-[26px] w-[26px] rounded-full border border-[var(--border-strong)] opacity-0 transition-opacity duration-200 will-change-transform"
    />
  );
}
