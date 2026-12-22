import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Download,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
  Cpu,
  BadgeCheck,
} from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/cn';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Actions' | 'Links';
  label: string;
  hint?: string;
  icon: typeof Search;
  keywords: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenProject: (slug: string) => void;
  onOpenTerminal: () => void;
}

/**
 * Keyboard-first Ctrl+K command palette (in-house implementation following 21st.dev glass styling).
 * Automatically includes every project defined in `src/data/portfolio.ts`.
 */
export function CommandPalette({
  open,
  onClose,
  onNavigateSection,
  onOpenProject,
  onOpenTerminal,
}: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'About & Education',
        hint: 'CGPA 8.66 · ZENITH ’26',
        icon: User,
        keywords: 'about summary education cgpa anurag',
        run: () => onNavigateSection('about'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Skills',
        hint: 'Languages, ML, Frameworks, DBs',
        icon: Cpu,
        keywords: 'skills tech stack python java react sql numpy',
        run: () => onNavigateSection('skills'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Projects',
        hint: `${PORTFOLIO.projects.length} case studies`,
        icon: FolderGit2,
        keywords: 'projects portfolio work filter',
        run: () => onNavigateSection('projects'),
      },
      {
        id: 'nav-timeline',
        group: 'Navigation',
        label: 'Achievements & Experience',
        hint: "ZENITH '26 · Metaverse Gaming Club",
        icon: Award,
        keywords: 'achievements hackathon experience zenith club',
        run: () => onNavigateSection('timeline'),
      },
      {
        id: 'nav-certs',
        group: 'Navigation',
        label: 'Certifications',
        hint: `${PORTFOLIO.certifications.length} verified`,
        icon: BadgeCheck,
        keywords: 'certifications mcp anthropic iit hyderabad',
        run: () => onNavigateSection('certifications'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact',
        hint: PORTFOLIO.profile.email,
        icon: Mail,
        keywords: 'contact email linkedin github leetcode hackerrank',
        run: () => onNavigateSection('contact'),
      },
      ...PORTFOLIO.projects.map((p) => ({
        id: `project-${p.slug}`,
        group: 'Projects' as const,
        label: `${p.title} — ${p.subtitle}`,
        hint: p.categories.join(' · '),
        icon: ArrowRight,
        keywords: `${p.title} ${p.subtitle} ${p.slug} ${p.stack.join(' ')} ${p.categories.join(' ')}`,
        run: () => onOpenProject(p.slug),
      })),
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: PORTFOLIO.profile.resumeFileName,
        icon: Download,
        keywords: 'resume pdf cv download',
        run: () => {
          const a = document.createElement('a');
          a.href = PORTFOLIO.profile.resumeUrl;
          a.download = PORTFOLIO.profile.resumeFileName;
          a.click();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: `Current: ${theme}`,
        icon: theme === 'dark' ? Sun : Moon,
        keywords: 'theme dark light toggle mode',
        run: () => toggleTheme(),
      },
      {
        id: 'act-terminal',
        group: 'Actions',
        label: 'Open Terminal Easter Egg',
        hint: 'Shortcut: `',
        icon: Terminal,
        keywords: 'terminal cli easter egg shell',
        run: () => onOpenTerminal(),
      },
      ...PORTFOLIO.socials.map((s) => ({
        id: `social-${s.id}`,
        group: 'Links' as const,
        label: s.label,
        hint: s.handle,
        icon: ArrowRight,
        keywords: `${s.label} ${s.handle} social profile`,
        run: () => window.open(s.url, '_blank', 'noopener,noreferrer'),
      })),
    ];

    return base;
  }, [onNavigateSection, onOpenProject, onOpenTerminal, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        (it.hint ?? '').toLowerCase().includes(q) ||
        it.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  const grouped = useMemo(() => {
    const groups: CommandItem['group'][] = ['Navigation', 'Projects', 'Actions', 'Links'];
    return groups
      .map((group) => ({
        group,
        entries: filtered.filter((item) => item.group === group),
      }))
      .filter((g) => g.entries.length > 0);
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[var(--muted)]">
                  No matches for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                grouped.map(({ group, entries }) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      {group}
                    </p>
                    {entries.map((item) => {
                      const flatIdx = filtered.indexOf(item);
                      const isActive = flatIdx === activeIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIdx)}
                          onClick={() => {
                            item.run();
                            onClose();
                          }}
                          className={cn(
                            'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
                            isActive
                              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]'
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <Icon className="h-4 w-4 shrink-0" />
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          {item.hint && (
                            <span className="hidden shrink-0 font-mono text-[11px] text-[var(--muted)] sm:inline">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
