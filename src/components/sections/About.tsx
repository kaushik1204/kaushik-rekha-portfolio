import { motion } from 'framer-motion';
import { GraduationCap, Trophy } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { BorderBeam } from '@/components/ui/BorderBeam';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

export function About() {
  const { reducedMotion } = useDeviceCapability();
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="01 / About"
          title="Building ML pipelines and full-stack software."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Summary + Counters (ONLY CGPA and hackathon rank) */}
          <motion.div {...reveal} className="flex flex-col gap-6 lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
                {PORTFOLIO.profile.summary}
              </p>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SpotlightCard className="relative p-6">
                <BorderBeam className="opacity-60" />
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    {PORTFOLIO.counters.cgpa.label}
                  </span>
                  <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                </div>
                <div className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
                  <AnimatedCounter
                    value={PORTFOLIO.counters.cgpa.value}
                    decimals={PORTFOLIO.counters.cgpa.decimals}
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-[var(--muted)]">
                  {PORTFOLIO.counters.cgpa.sublabel}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    {PORTFOLIO.counters.hackathonRank.label}
                  </span>
                  <Trophy className="h-4 w-4 text-[var(--accent-2)]" />
                </div>
                <div className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
                  <AnimatedCounter
                    prefix={PORTFOLIO.counters.hackathonRank.prefix}
                    value={PORTFOLIO.counters.hackathonRank.value}
                    suffix={PORTFOLIO.counters.hackathonRank.suffix}
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-[var(--muted)]">
                  {PORTFOLIO.counters.hackathonRank.sublabel}
                </p>
              </SpotlightCard>
            </div>
          </motion.div>

          {/* Education cards */}
          <motion.div
            {...reveal}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
              Education
            </h3>
            {PORTFOLIO.education.map((edu) => (
              <SpotlightCard key={edu.institution} className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-[var(--text)]">
                      {edu.institution}
                    </h4>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{edu.degree}</p>
                  </div>
                  <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                    {edu.score}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono text-xs text-[var(--muted)]">
                  <span>{edu.location}</span>
                  <span>{edu.period}</span>
                </div>
              </SpotlightCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
