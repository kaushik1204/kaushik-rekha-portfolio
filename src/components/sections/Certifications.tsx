import { motion } from 'framer-motion';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

export function Certifications() {
  const { reducedMotion } = useDeviceCapability();
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="05 / Certifications" title="Certifications" />

        <motion.div {...reveal} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PORTFOLIO.certifications.map((cert) => (
            <SpotlightCard key={cert.id} className="flex flex-col justify-between p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-[var(--accent)]">{cert.issuer}</p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                  <BadgeCheck className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  View Certificate
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
