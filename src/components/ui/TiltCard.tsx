import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Subtle 3D perspective tilt wrapper (pattern adapted from Aceternity UI).
 * Disabled on touch, reduced motion, or weak devices; zero per-frame React re-renders.
 */
export function TiltCard({ children, className, maxTilt = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isTouch, reducedMotion, isWeakDevice } = useDeviceCapability();
  const disabled = isTouch || reducedMotion || isWeakDevice;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * maxTilt * 2).toFixed(2);
    const ry = (px * maxTilt * 2).toFixed(2);
    ref.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        'transition-transform duration-300 ease-out [transform-style:preserve-3d] will-change-transform',
        className
      )}
    >
      {children}
    </div>
  );
}
