import { useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';

interface OrbitingSkillsProps {
  inner: string[];
  outer: string[];
  centerLabel?: string;
}

/**
 * Orbiting skill hub (pattern adapted from Magic UI Orbiting Circles, MIT).
 * Pure CSS transforms on compositor layer; pauses cleanly on hover or reduced motion.
 */
export function OrbitingSkills({ inner, outer, centerLabel = 'KR' }: OrbitingSkillsProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={cn(
        'relative flex h-[248px] w-full items-center justify-center overflow-hidden sm:h-[304px]',
        paused && 'orbit-paused'
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Orbiting core technical stack"
    >
      {/* Orbit rings */}
      <div
        aria-hidden="true"
        className="absolute h-[112px] w-[112px] rounded-full border border-dashed border-[var(--border-strong)] sm:h-[152px] sm:w-[152px]"
      />
      <div
        aria-hidden="true"
        className="absolute h-[192px] w-[192px] rounded-full border border-[var(--border)] sm:h-[248px] sm:w-[248px]"
      />

      {/* Center hub */}
      <div className="relative z-10 flex h-12 w-12 flex-col items-center justify-center rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] shadow-[0_0_28px_var(--accent-glow)] sm:h-14 sm:w-14">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)]">
          {centerLabel}
        </span>
      </div>

      {/* Inner orbit */}
      {inner.map((skill, idx) => {
        const angle = (360 / inner.length) * idx;
        return (
          <span
            key={skill}
            style={
              {
                '--orbit-start': `${angle}deg`,
                '--orbit-duration': '22s',
              } as CSSProperties
            }
            className="orbit-item orbit-ring-inner absolute z-20 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text)] shadow-sm sm:px-2.5 sm:py-1 sm:text-[11px]"
          >
            {skill}
          </span>
        );
      })}

      {/* Outer orbit */}
      {outer.map((skill, idx) => {
        const angle = (360 / outer.length) * idx + 15;
        return (
          <span
            key={skill}
            style={
              {
                '--orbit-start': `${angle}deg`,
                '--orbit-duration': '34s',
              } as CSSProperties
            }
            className="orbit-item-reverse orbit-ring-outer absolute z-20 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--text-secondary)] shadow-sm sm:px-2.5 sm:py-1 sm:text-[10px]"
          >
            {skill}
          </span>
        );
      })}
    </div>
  );
}
