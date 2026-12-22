import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type Lenis from 'lenis';
import { PORTFOLIO } from '@/data/portfolio';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { ProjectCaseStudy } from '@/components/sections/ProjectCaseStudy';
import { Timeline } from '@/components/sections/Timeline';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { TerminalEasterEgg } from '@/components/ui/TerminalEasterEgg';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { IntroOverlay, shouldShowIntro } from '@/components/ui/IntroOverlay';
import { NeuralFallback } from '@/components/three/NeuralFallback';
import { SceneErrorBoundary } from '@/components/three/SceneErrorBoundary';

const NeuralNetworkHero = lazy(() => import('@/components/three/NeuralNetworkHero'));

const SECTION_IDS = ['about', 'skills', 'projects', 'timeline', 'certifications', 'contact'];

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return PORTFOLIO.projects.some((p) => p.slug === slug) ? slug : null;
}

export default function App() {
  const { reducedMotion, isWeakDevice, enableHeavyEffects } = useDeviceCapability();
  const [projectSlug, setProjectSlug] = useState<string | null>(() =>
    getSlugFromPath(window.location.pathname)
  );
  const [activeSection, setActiveSection] = useState('about');
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [mount3D, setMount3D] = useState(false);
  const [showIntro, setShowIntro] = useState<boolean>(() =>
    shouldShowIntro(!getSlugFromPath(window.location.pathname))
  );
  const [sceneVisible, setSceneVisible] = useState<boolean>(
    () => !shouldShowIntro(!getSlugFromPath(window.location.pathname))
  );

  // If reduced motion turns on mid-session, dismiss intro immediately
  useEffect(() => {
    if (reducedMotion && showIntro) {
      setShowIntro(false);
      setSceneVisible(true);
    }
  }, [reducedMotion, showIntro]);

  // Defer 3D chunk mounting until after initial paint so hero LCP is immediate
  useEffect(() => {
    if (!enableHeavyEffects) {
      setMount3D(false);
      return;
    }
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
    if (ric) {
      const id = ric(() => setMount3D(true), { timeout: 600 });
      return () => cic?.(id);
    }
    const id = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(id);
  }, [enableHeavyEffects]);

  const activeProject = useMemo(
    () => (projectSlug ? PORTFOLIO.projects.find((p) => p.slug === projectSlug) ?? null : null),
    [projectSlug]
  );

  // History sync for direct `/projects/:slug` URLs
  useEffect(() => {
    const onPopState = () => setProjectSlug(getSlugFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global keyboard shortcuts: Ctrl/Cmd+K and backtick (`)
  useEffect(() => {
    if (showIntro) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setCommandOpen((v) => !v);
        return;
      }

      if (e.key === '`' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTyping) {
        e.preventDefault();
        setCommandOpen(false);
        setTerminalOpen((v) => !v);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIntro]);

  // Highlight active section in navbar on scroll
  useEffect(() => {
    if (projectSlug) return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projectSlug]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, [reducedMotion]);

  const navigateSection = useCallback(
    (sectionId: string) => {
      if (projectSlug) {
        window.history.pushState({}, '', `/#${sectionId}`);
        setProjectSlug(null);
        window.setTimeout(() => scrollToSection(sectionId), 120);
      } else {
        scrollToSection(sectionId);
      }
    },
    [projectSlug, scrollToSection]
  );

  const openProject = useCallback((slug: string) => {
    window.history.pushState({}, '', `/projects/${encodeURIComponent(slug)}`);
    setProjectSlug(slug);
  }, []);

  const goHome = useCallback(() => {
    if (projectSlug) {
      window.history.pushState({}, '', '/');
      setProjectSlug(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [projectSlug, reducedMotion]);

  const backToProjects = useCallback(() => {
    window.history.pushState({}, '', '/#projects');
    setProjectSlug(null);
    window.setTimeout(() => scrollToSection('projects'), 120);
  }, [scrollToSection]);

  const handleIntroRevealStart = useCallback(() => setSceneVisible(true), []);
  const handleIntroComplete = useCallback(() => setShowIntro(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll enabled={!reducedMotion && !isWeakDevice && !projectSlug}>
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
          {showIntro && (
            <IntroOverlay
              onRevealStart={handleIntroRevealStart}
              onComplete={handleIntroComplete}
            />
          )}
          <CustomCursor />
          <Navbar
            activeSection={activeSection}
            isCaseStudy={Boolean(activeProject)}
            onNavigateSection={navigateSection}
            onGoHome={goHome}
            onOpenCommand={() => {
              setTerminalOpen(false);
              setCommandOpen(true);
            }}
            onOpenTerminal={() => {
              setCommandOpen(false);
              setTerminalOpen(true);
            }}
          />

          <main>
            <AnimatePresence mode="wait">
              {activeProject ? (
                <ProjectCaseStudy
                  key={activeProject.slug}
                  project={activeProject}
                  onBack={backToProjects}
                  onOpenProject={openProject}
                />
              ) : (
                <motion.div
                  key="home"
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Hero
                    onViewProjects={() => scrollToSection('projects')}
                    sceneVisible={sceneVisible}
                    sceneSlot={
                      mount3D && enableHeavyEffects ? (
                        <SceneErrorBoundary fallback={<NeuralFallback />}>
                          <Suspense fallback={<NeuralFallback />}>
                            <NeuralNetworkHero />
                          </Suspense>
                        </SceneErrorBoundary>
                      ) : (
                        <NeuralFallback />
                      )
                    }
                  />
                  <About />
                  <Skills />
                  <Projects onOpenProject={openProject} />
                  <Timeline />
                  <Certifications />
                  <Contact />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <Footer
            onOpenCommand={() => setCommandOpen(true)}
            onOpenTerminal={() => setTerminalOpen(true)}
          />

          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onNavigateSection={navigateSection}
            onOpenProject={openProject}
            onOpenTerminal={() => setTerminalOpen(true)}
          />

          <TerminalEasterEgg
            open={terminalOpen}
            onClose={() => setTerminalOpen(false)}
            onOpenProject={openProject}
            onNavigateSection={navigateSection}
          />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}
