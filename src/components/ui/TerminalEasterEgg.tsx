import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useTheme } from '@/hooks/useTheme';

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'err';
  text: string;
}

interface TerminalEasterEggProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (slug: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function TerminalEasterEgg({
  open,
  onClose,
  onOpenProject,
  onNavigateSection,
}: TerminalEasterEggProps) {
  const { theme, toggleTheme } = useTheme();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 0,
      kind: 'out',
      text: `Kaushik Rekha CLI · type "help" for available commands.`,
    },
  ]);
  const counterRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, open]);

  const append = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: counterRef.current++ })),
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    setInput('');

    const [cmd, ...rest] = raw.split(/\s+/);
    const lower = cmd.toLowerCase();
    const arg = rest.join(' ').toLowerCase();

    append([{ kind: 'cmd', text: raw }]);

    switch (lower) {
      case 'help':
        append([
          {
            kind: 'out',
            text: [
              'Available commands:',
              '  whoami        — brief profile summary',
              '  skills        — list skill categories',
              '  ls projects   — list portfolio projects',
              '  open <slug>   — open a project case study',
              '  rank          — hackathon & academic snapshot',
              '  contact       — email & profile links (no phone)',
              '  theme         — toggle dark / light mode',
              '  clear         — clear terminal history',
              '  exit          — close terminal',
            ].join('\n'),
          },
        ]);
        break;
      case 'whoami':
        append([{ kind: 'out', text: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.summary}` }]);
        break;
      case 'skills':
        append([
          {
            kind: 'out',
            text: PORTFOLIO.skillCategories
              .map((cat) => `${cat.title}: ${cat.items.join(', ')}`)
              .join('\n'),
          },
        ]);
        break;
      case 'ls':
        if (!arg || arg === 'projects') {
          append([
            {
              kind: 'out',
              text: PORTFOLIO.projects
                .map((p) => `${p.slug.padEnd(18)} [${p.categories.join(', ')}]  ${p.title}`)
                .join('\n'),
            },
          ]);
        } else {
          append([{ kind: 'err', text: `Unknown target "${arg}". Try "ls projects".` }]);
        }
        break;
      case 'open': {
        const match = PORTFOLIO.projects.find((p) => p.slug.toLowerCase() === arg);
        if (match) {
          append([{ kind: 'out', text: `Opening case study: ${match.title}...` }]);
          window.setTimeout(() => {
            onClose();
            onOpenProject(match.slug);
          }, 220);
        } else if (['about', 'skills', 'projects', 'timeline', 'certifications', 'contact'].includes(arg)) {
          append([{ kind: 'out', text: `Jumping to #${arg}...` }]);
          window.setTimeout(() => {
            onClose();
            onNavigateSection(arg);
          }, 180);
        } else {
          append([
            {
              kind: 'err',
              text: `Not found: "${arg}". Valid slugs: ${PORTFOLIO.projects.map((p) => p.slug).join(', ')}`,
            },
          ]);
        }
        break;
      }
      case 'rank':
        append([
          {
            kind: 'out',
            text: `CGPA: ${PORTFOLIO.counters.cgpa.value} (Anurag University)\nHackathon: Top ${PORTFOLIO.counters.hackathonRank.value} of 300 teams (ZENITH '26, MLRIT)`,
          },
        ]);
        break;
      case 'contact':
        append([
          {
            kind: 'out',
            text: [
              `Email: ${PORTFOLIO.profile.email}`,
              ...PORTFOLIO.socials.map((s) => `${s.label}: ${s.url}`),
            ].join('\n'),
          },
        ]);
        break;
      case 'theme':
        toggleTheme();
        append([{ kind: 'out', text: `Switched theme from ${theme} to ${theme === 'dark' ? 'light' : 'dark'}.` }]);
        break;
      case 'clear':
        setLines([]);
        break;
      case 'exit':
      case 'quit':
        onClose();
        break;
      default:
        append([
          {
            kind: 'err',
            text: `Command not found: "${cmd}". Type "help" for available commands.`,
          },
        ]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[95] flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[380px] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0B0E] text-[#E4E4E7] shadow-2xl"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#121217] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>kaushik@portfolio:~</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Output */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
              {lines.map((line) => (
                <div key={line.id} className="mb-2 whitespace-pre-wrap break-words">
                  {line.kind === 'cmd' ? (
                    <p>
                      <span className="text-cyan-400">$</span>{' '}
                      <span className="text-zinc-100">{line.text}</span>
                    </p>
                  ) : line.kind === 'err' ? (
                    <p className="text-rose-400">{line.text}</p>
                  ) : (
                    <p className="text-zinc-300">{line.text}</p>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#101014] px-4 py-3 font-mono text-xs sm:text-[13px]"
            >
              <span className="text-cyan-400">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                placeholder="Type help, ls projects, open signalops..."
                className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
