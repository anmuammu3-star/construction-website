import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { DEMO_PROJECT_COMMISSIONS } from '@/data/projects';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/animations/gsap';
import { createHorizontalScroll } from '@/lib/animations/primitives';

/**
 * Pinned horizontal portfolio scroll section on desktop & tablet,
 * gracefully degrading to a responsive grid on mobile and under prefers-reduced-motion.
 */
export function HorizontalPortfolioRail() {
  const isTabletOrDesktop = useMediaQuery('md');
  const prefersReducedMotion = useReducedMotion();
  const useHorizontalPin = isTabletOrDesktop && !prefersReducedMotion;

  const [railProgress, setRailProgress] = useState<number>(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!useHorizontalPin || !sectionRef.current || !trackRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      if (!sectionRef.current || !trackRef.current) return;
      createHorizontalScroll(sectionRef.current, trackRef.current, (p) => {
        setRailProgress(p);
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [useHorizontalPin]);

  return (
    <section
      id="featured-projects-rail"
      aria-label="Featured Commissions Horizontal Showcase"
      className="relative w-full border-t border-hairline bg-canvas"
    >
      {useHorizontalPin ? (
        <div key="horizontal-pin-host">
          <div
            ref={sectionRef}
            className="flex min-h-screen flex-col justify-between overflow-hidden py-10 lg:py-14"
          >
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <Heading as="h2" scale="eyebrow">
                  Featured commissions (demo portfolio)
                </Heading>
                <Heading as="h3" scale="title" className="mt-3">
                  Selected residential and{' '}
                  <span className="font-serif-editorial italic font-normal text-slate">
                    structural studies
                  </span>
                </Heading>
              </div>
              <ButtonLink to="/projects" variant="secondary" size="md">
                <span>View archive</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Container>

          <div className="my-auto w-full overflow-hidden py-6">
            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-8 px-[var(--gutter-x)] will-change-transform lg:gap-12"
            >
              {DEMO_PROJECT_COMMISSIONS.map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="group flex w-[70vw] max-w-[580px] shrink-0 flex-col justify-between transition-transform duration-[var(--duration-base)] hover:-translate-y-[2px]"
                >
                  <div>
                    <MediaFrame
                      kind="image"
                      aspectRatio="16/10"
                      compact
                      src={project.imageSrc}
                      blueprintVariant={project.blueprintVariant}
                      slotTitle={project.title}
                      assetDirectory={`/public/assets/images/${project.code.toLowerCase()}/`}
                      specification={project.structuralScope}
                    />
                    <div className="mt-4 flex items-start justify-between gap-4 border-b border-hairline pb-4">
                      <div>
                        <p className="font-mono text-xs text-sky">
                          {project.code} · {project.typology}
                        </p>
                        <h4 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.025em] text-charcoal transition-colors group-hover:text-slate">
                          {project.title}
                        </h4>
                        <p className="mt-1.5 line-clamp-2 max-w-md text-sm leading-relaxed text-graphite">
                          {project.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-2 h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <Container>
            <div className="flex items-center justify-between gap-4 border-t border-hairline pt-4">
              <span className="font-mono text-xs text-muted">
                Horizontal commission rail · Scroll to traverse
              </span>
              <div className="h-1 max-w-sm flex-1 overflow-hidden bg-surface">
                <div
                  className="h-full bg-sky transition-[width] duration-75"
                  style={{ width: `${Math.round(railProgress * 100)}%` }}
                />
              </div>
              <span className="font-mono text-xs tabular-nums text-slate">
                {Math.round(railProgress * 100)}%
              </span>
            </div>
          </Container>
        </div>
        </div>
      ) : (
        <div key="horizontal-fallback-host">
          <Container className="py-[var(--section-space-lg)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Heading as="h2" scale="eyebrow">
                Featured commissions (demo blueprints)
              </Heading>
              <Heading as="h3" scale="title" className="mt-3">
                Selected architectural frameworks awaiting verified photography
              </Heading>
            </div>
            <ButtonLink to="/projects" variant="secondary" size="md">
              <span>All projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {DEMO_PROJECT_COMMISSIONS.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group block transition-transform duration-[var(--duration-base)] hover:-translate-y-[2px]"
              >
                <MediaFrame
                  kind="image"
                  aspectRatio="16/10"
                  compact
                  src={project.imageSrc}
                  blueprintVariant={project.blueprintVariant}
                  slotTitle={project.title}
                  assetDirectory={`/public/assets/images/${project.code.toLowerCase()}/`}
                  specification={project.structuralScope}
                />
                <div className="mt-4 flex items-start justify-between gap-4 border-b border-hairline pb-4">
                  <div>
                    <span className="font-mono text-xs text-sky">
                      {project.code} · {project.typology}
                    </span>
                    <h4 className="mt-1 font-display text-lg font-medium text-charcoal group-hover:text-slate">
                      {project.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-graphite">{project.summary}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-sky" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
        </div>
      )}
    </section>
  );
}
