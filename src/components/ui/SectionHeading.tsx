import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-10 max-w-2xl space-y-3 sm:mb-12', className)}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
        {title}
      </h2>
      {description && <p className="text-base leading-relaxed text-[var(--muted)]">{description}</p>}
    </div>
  );
}
