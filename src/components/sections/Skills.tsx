import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers, BookOpen, GitBranch } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { OrbitingSkills } from '@/components/ui/OrbitingSkills';
import { cn } from '@/lib/cn';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

const CATEGORY_ICON: Record<string, typeof Code2> = {
  languages: Code2,
  ml: Cpu,
  frameworks: Layers,
  databases: Database,
  'core-cs': BookOpen,
  tools: GitBranch,
};

export function Skills() {
  const { reducedMotion } = useDeviceCapability();
  const byId = new Map(PORTFOLIO.skillCategories.map((c) => [c.id, c]));
  const languages = byId.get('languages');
  const ml = byId.get('ml');
  const frameworks = byId.get('frameworks');
  const databases = byId.get('databases');
  const coreCs = byId.get('core-cs');
  const tools = byId.get('tools');

  const renderCard = (categoryId: string, className?: string) => {
    const category = byId.get(categoryId);
    if (!category) return null;
    const Icon = CATEGORY_ICON[category.id] ?? Code2;

    return (
      <SpotlightCard key={category.id} className={cn('p-6', className)}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">{category.title}</h3>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--accent)]">
            <Icon className="h-4 w-4" />
          </span>
        </div>
        <p className="mb-4 text-xs leading-relaxed text-[var(--muted)]">{category.description}</p>
        <div className="flex flex-wrap gap-2">
          {category.items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--text)]"
            >
              {item}
            </span>
          ))}
        </div>
      </SpotlightCard>
    );
  };

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 / Skills"
          title="Languages, ML foundations, frameworks & storage."
        />

        <motion.div {...reveal} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Row 1–2: Orbit centerpiece spanning 2 rows on lg */}
          <SpotlightCard className="flex flex-col justify-between p-6 md:col-span-2 lg:col-span-1 lg:row-span-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                Core Stack Orbit
              </span>
              <h3 className="mt-1 font-display text-lg font-semibold text-[var(--text)]">
                End-to-end ML &amp; Web
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">Hover to pause rotation.</p>
            </div>
            <OrbitingSkills
              inner={PORTFOLIO.orbitSkills.inner}
              outer={PORTFOLIO.orbitSkills.outer}
              centerLabel="KR"
            />
          </SpotlightCard>

          {languages && renderCard(languages.id)}
          {databases && renderCard(databases.id)}
          {ml && renderCard(ml.id, 'md:col-span-2 lg:col-span-2')}

          {/* Row 3 */}
          {frameworks && renderCard(frameworks.id, 'md:col-span-2 lg:col-span-1')}
          {coreCs && renderCard(coreCs.id)}
          {tools && renderCard(tools.id)}
        </motion.div>
      </div>
    </section>
  );
}
