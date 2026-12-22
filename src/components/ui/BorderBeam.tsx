import { cn } from '@/lib/cn';

/**
 * Subtle perimeter glow accent (pattern adapted from Magic UI Border Beam, MIT).
 */
export function BorderBeam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'border-beam-element pointer-events-none absolute inset-0 rounded-[inherit] p-[1px]',
        className
      )}
      style={{
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    >
      <div
        className="absolute inset-[-120%] animate-[spin_9s_linear_infinite]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, var(--accent) 320deg, var(--accent-2) 345deg, transparent 360deg)',
        }}
      />
    </div>
  );
}
