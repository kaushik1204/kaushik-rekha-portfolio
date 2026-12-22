import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PORTFOLIO, PROJECT_FILTERS, type ProjectCategory, type ProjectItem } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TiltCard } from '@/components/ui/TiltCard';
import { cn } from '@/lib/cn';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

interface ProjectsProps {
  onOpenProject: (slug: string) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const { reducedMotion } = useDeviceCapability();

  const filtered =
    filter === 'All'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="03 / Projects"
            title="Selected work & engineering case studies."
            description="Open a project to see the problem, approach and results."
            className="mb-0"
          />

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm',
                    active ? 'text-[var(--bg)]' : 'text-[var(--muted)] hover:text-[var(--text)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--text)]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project: ProjectItem) => (
              <motion.article
                key={project.slug}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full"
              >
                <TiltCard className="w-full" maxTilt={5}>
                  <SpotlightCard className="group flex h-full flex-col p-6">
                    <div className="mb-4 flex items-start justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)]"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                      {project.badge && (
                        <span className="shrink-0 rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project.slug)}
                          className="text-left focus-visible:underline"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
                        {project.subtitle}
                        {project.teamNote ? ` · ${project.teamNote}` : ''}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      {project.highlightMetric && (
                        <div className="mt-4 inline-flex items-baseline gap-2 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-3 py-1.5">
                          <span className="font-display text-lg font-bold text-[var(--accent)]">
                            {project.highlightMetric.value}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                            {project.highlightMetric.label}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)]/70 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project.slug)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                      >
                        Case Study
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                        {project.links.liveDemo && (
                          <a
                            href={project.links.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
