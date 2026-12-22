import { Terminal } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

export function Footer({ onOpenTerminal, onOpenCommand }: { onOpenTerminal: () => void; onOpenCommand: () => void }) {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-[var(--text)]">{PORTFOLIO.profile.name}</p>
          <p className="text-xs text-[var(--muted)]">
            {PORTFOLIO.profile.location} · Built with React, TypeScript, Tailwind CSS &amp; React Three Fiber
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 font-mono transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            Ctrl+K
          </button>
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 font-mono transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Terminal className="h-3.5 w-3.5" />
            `terminal
          </button>
        </div>
      </div>
    </footer>
  );
}
