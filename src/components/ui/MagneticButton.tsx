import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Lightweight magnetic wrapper (pattern adapted from React Bits).
 * Writes transform directly via ref (no React re-renders per mousemove).
 */
export function MagneticButton({ children, className, strength = 0.22 }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isTouch, reducedMotion, isWeakDevice } = useDeviceCapability();
  const disabled = isTouch || reducedMotion || isWeakDevice;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn('inline-flex transition-transform duration-200 ease-out will-change-transform', className)}
    >
      {children}
    </div>
  );
}
