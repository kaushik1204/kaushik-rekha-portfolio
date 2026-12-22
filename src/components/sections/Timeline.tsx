import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, ExternalLink } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

gsap.registerPlugin(ScrollTrigger);

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useDeviceCapability();

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        '.timeline-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.16,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="timeline" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 / Achievements & Experience"
          title="Milestones & leadership."
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-[var(--border-strong)] sm:left-4"
          />
          {/* Scroll-animated beam (pattern adapted from Aceternity Tracing Beam) */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-3 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)] to-transparent sm:left-4"
          />

          <div className="space-y-6">
            {PORTFOLIO.timeline.map((item) => {
              const Icon = item.kind === 'achievement' ? Award : Briefcase;
              return (
                <div key={item.id} className="timeline-card relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[34px] top-6 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent)]/50 bg-[var(--bg)] text-[var(--accent)] sm:-left-[46px]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <SpotlightCard className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                            {item.kind}
                          </span>
                          <span className="font-mono text-xs text-[var(--muted)]">
                            {item.period}
                          </span>
                          {item.location && (
                            <span className="font-mono text-xs text-[var(--muted)]">
                              · {item.location}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-[var(--accent)]">
                          {item.organization}
                        </p>
                      </div>

                      {item.highlight && (
                        <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                          {item.highlight}
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {item.description}
                    </p>

                    {item.details.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">
                        {item.details.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.certificateUrl && (
                      <div className="mt-5">
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          {item.certificateLabel ?? 'View Certificate'}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
