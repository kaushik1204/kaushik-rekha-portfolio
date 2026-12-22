import { useEffect, useState, type ReactNode } from 'react';
import { Moon, Sun, Terminal, Search, Menu, X, Download } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/cn';

interface NavbarProps {
  activeSection: string;
  isCaseStudy: boolean;
  onNavigateSection: (sectionId: string) => void;
  onGoHome: () => void;
  onOpenCommand: () => void;
  onOpenTerminal: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

function IconButton({
  onClick,
  label,
  title,
  children,
}: {
  onClick: () => void;
  label: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={title ?? label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/70 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
    >
      {children}
    </button>
  );
}

export function Navbar({
  activeSection,
  isCaseStudy,
  onNavigateSection,
  onGoHome,
  onOpenCommand,
  onOpenTerminal,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    if (isCaseStudy) {
      onGoHome();
      window.setTimeout(() => onNavigateSection(id), 80);
    } else {
      onNavigateSection(id);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full px-3 py-2 transition-all duration-300 sm:px-4',
          scrolled || mobileOpen ? 'surface-glass shadow-[var(--shadow-card)]' : 'border border-transparent bg-transparent'
        )}
      >
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onGoHome();
          }}
          className="group inline-flex items-center gap-2.5 rounded-full pr-2 text-left"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] font-mono text-xs font-semibold text-[var(--accent)] transition-transform group-hover:scale-105">
            {PORTFOLIO.profile.shortMark}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-[var(--text)] sm:inline">
            {PORTFOLIO.profile.name}
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = !isCaseStudy && activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={cn(
                  'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                )}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Utility actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="hidden h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 text-xs text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
              Ctrl K
            </kbd>
          </button>

          <IconButton onClick={onOpenTerminal} label="Open terminal" title="Terminal (`)">
            <Terminal className="h-4 w-4" />
          </IconButton>

          <IconButton
            onClick={toggleTheme}
            label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </IconButton>

          <a
            href={PORTFOLIO.profile.resumeUrl}
            download={PORTFOLIO.profile.resumeFileName}
            className="hidden h-9 items-center gap-1.5 rounded-full bg-[var(--text)] px-3.5 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90 md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/70 text-[var(--text)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="surface-glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 shadow-[var(--shadow-card)] lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = !isCaseStudy && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between rounded-xl px-4 text-left text-sm font-medium transition-colors',
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]'
                  )}
                >
                  <span>{link.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />}
                </button>
              );
            })}
            <div className="mt-2 flex items-center gap-2 border-t border-[var(--border)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--text)]"
              >
                <Search className="h-4 w-4" />
                Command Palette
              </button>
              <a
                href={PORTFOLIO.profile.resumeUrl}
                download={PORTFOLIO.profile.resumeFileName}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--text)] text-sm font-medium text-[var(--bg)]"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
