import { cn } from '@/lib/cn';
import { useEffect, useRef, useState } from 'react';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Cursor-tracked radial spotlight card (pattern adapted from React Bits).
 * Uses direct CSS variable writes on mousemove so React never re-renders while hovering.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'var(--accent-glow)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isTouch, reducedMotion } = useDeviceCapability();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (isTouch || reducedMotion) setActive(false);
  }, [isTouch, reducedMotion]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => !isTouch && !reducedMotion && setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={cn('surface-card relative overflow-hidden rounded-2xl transition-colors duration-300', className)}
    >
      {!isTouch && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: active ? 1 : 0,
            background: `radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
