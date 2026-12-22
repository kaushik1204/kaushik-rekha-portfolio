import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { DecryptedText } from '@/components/ui/DecryptedText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

interface HeroProps {
  onViewProjects: () => void;
  sceneSlot?: ReactNode;
  sceneVisible?: boolean;
}

export function Hero({ onViewProjects, sceneSlot, sceneVisible = true }: HeroProps) {
  const { reducedMotion } = useDeviceCapability();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-architectural-grid pt-24 pb-16 sm:pt-28"
    >
      {/* Ambient gradient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 72% 40%, var(--accent-soft), transparent 70%), radial-gradient(ellipse 50% 45% at 20% 25%, var(--accent-2-soft), transparent 65%), linear-gradient(to bottom, transparent 60%, var(--bg) 100%)',
        }}
      />

      {/* Interactive 3D neural network slot (lazy-loaded & faded in after intro) */}
      {sceneSlot && (
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: sceneVisible ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0"
        >
          {sceneSlot}
        </motion.div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--accent)]">
              <span className="relative flex h-2 w-2">
                <span className="ambient-pulse absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              {PORTFOLIO.profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {PORTFOLIO.profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold leading-[1.03] tracking-tight text-[var(--text)] sm:text-7xl lg:text-[5.25rem]"
          >
            {PORTFOLIO.profile.name}
          </motion.h1>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex items-center gap-2 font-mono text-base font-medium text-[var(--accent)] sm:text-xl"
          >
            <span className="text-[var(--muted)]">&gt;</span>
            <DecryptedText texts={PORTFOLIO.profile.roles} />
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PORTFOLIO.profile.anchorLine}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--text)] px-6 text-sm font-semibold text-[var(--bg)] shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              <a
                href={PORTFOLIO.profile.resumeUrl}
                download={PORTFOLIO.profile.resumeFileName}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/85 px-6 text-sm font-semibold text-[var(--text)] backdrop-blur transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Compact recruiter scan strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 font-mono text-xs text-[var(--muted)]"
          >
            <span>Python · Java · React · Spring Boot</span>
            <span>CGPA: 8.66</span>
            <span>ZENITH &apos;26 Top 10 / 300</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
