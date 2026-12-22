import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github, Info } from 'lucide-react';
import { PORTFOLIO, type ProjectItem } from '@/data/portfolio';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

interface ProjectCaseStudyProps {
  project: ProjectItem;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
}

export function ProjectCaseStudy({ project, onBack, onOpenProject }: ProjectCaseStudyProps) {
  const { reducedMotion } = useDeviceCapability();
  const idx = PORTFOLIO.projects.findIndex((p) => p.slug === project.slug);
  const nextProject = PORTFOLIO.projects[(idx + 1) % PORTFOLIO.projects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project.slug, onBack]);

  return (
    <motion.article
      key={project.slug}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen pt-24 pb-24 sm:pt-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Top back bar */}
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </button>

        {/* Header */}
        <header className="space-y-5 border-b border-[var(--border)] pb-10">
          <div className="flex flex-wrap items-center gap-2">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
              >
                {cat}
              </span>
            ))}
            {project.badge && (
              <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {project.badge}
              </span>
            )}
            {project.teamNote && (
              <span className="font-mono text-xs text-[var(--muted)]">{project.teamNote}</span>
            )}
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
            {project.title}
            <span className="block text-2xl font-medium text-[var(--muted)] sm:text-3xl">
              {project.subtitle}
            </span>
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--text)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
            {project.links.liveDemo && (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-5 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-85"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Body */}
        <div className="mt-12 space-y-12">
          {/* Problem */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              01 / Problem
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {project.caseStudy.problem}
            </p>
          </section>

          {/* Approach */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              02 / Approach
            </h2>
            <div className="space-y-3">
              {project.caseStudy.approach.map((step, i) => (
                <div
                  key={step}
                  className="surface-card flex items-start gap-4 rounded-xl p-4 sm:p-5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] font-mono text-xs font-semibold text-[var(--accent)]">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture Diagram */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              03 / Architecture Diagram
            </h2>
            <ArchitectureDiagram
              nodes={project.caseStudy.architecture.nodes}
              edges={project.caseStudy.architecture.edges}
              caption={project.caseStudy.architecture.caption}
            />
          </section>

          {/* Results */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              04 / Results &amp; Verified Outcomes
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.caseStudy.results.map((res) => (
                <SpotlightCard key={res.label} className="p-5 sm:p-6">
                  {res.value ? (
                    <div className="font-display text-3xl font-bold text-[var(--accent)]">
                      {res.value}
                    </div>
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-[var(--accent)]" />
                  )}
                  <h3 className="mt-2 font-display text-base font-semibold text-[var(--text)]">
                    {res.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{res.detail}</p>
                </SpotlightCard>
              ))}
            </div>

            {project.caseStudy.verificationNote && (
              <div className="flex items-start gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-muted)]/70 p-4 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <p>{project.caseStudy.verificationNote}</p>
              </div>
            )}
          </section>
        </div>

        {/* Next project nav */}
        {nextProject && nextProject.slug !== project.slug && (
          <div className="mt-16 border-t border-[var(--border)] pt-8">
            <button
              type="button"
              onClick={() => onOpenProject(nextProject.slug)}
              className="group surface-card flex w-full items-center justify-between gap-4 rounded-2xl p-6 text-left transition-colors hover:border-[var(--accent)]/45"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                  Next Case Study
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] sm:text-2xl">
                  {nextProject.title} — {nextProject.subtitle}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
            </button>
          </div>
        )}
      </div>
    </motion.article>
  );
}
