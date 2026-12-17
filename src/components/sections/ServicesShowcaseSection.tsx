import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { SERVICES_DEMO_DATA } from '@/data/services';
import { cn } from '@/lib/utils/cn';

/**
 * Editorial interactive architectural services index with sticky photo / structural blueprint toggle.
 */
export function ServicesShowcaseSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string>(SERVICES_DEMO_DATA[0].slug);
  const [blueprintMode, setBlueprintMode] = useState<boolean>(false);
  const activeService =
    SERVICES_DEMO_DATA.find((item) => item.slug === hoveredSlug) ?? SERVICES_DEMO_DATA[0];

  return (
    <Section id="services-showcase" surface="offwhite" spacing="lg" bordered>
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Heading as="h2" scale="eyebrow">
              Building disciplines (demo specification)
            </Heading>
            <Heading as="h3" scale="title" className="mt-3">
              Integrated structural execution from{' '}
              <span className="font-serif-editorial italic font-normal text-slate">
                substructure to envelope
              </span>
            </Heading>
          </div>
          <ButtonLink to="/services" variant="secondary" size="md">
            <span>All services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="divide-y divide-hairline border-y border-hairline lg:col-span-7">
            {SERVICES_DEMO_DATA.map((service) => {
              const isCurrent = service.slug === activeService.slug;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onMouseEnter={() => setHoveredSlug(service.slug)}
                  onFocus={() => setHoveredSlug(service.slug)}
                  className={cn(
                    'group relative flex items-start justify-between gap-6 py-7 transition-[background-color,padding] duration-[var(--duration-fast)]',
                    isCurrent ? 'bg-canvas px-5 -mx-5' : '',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute left-0 top-6 bottom-6 w-[2px] bg-sky transition-opacity duration-[var(--duration-fast)]',
                      isCurrent ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
                    <span className="mt-1 min-w-[120px] font-mono text-xs font-medium text-sky">
                      {service.code}
                    </span>
                    <div>
                      <h4 className="font-display text-lg font-medium tracking-[-0.02em] text-charcoal transition-colors group-hover:text-slate sm:text-xl">
                        {service.title}
                      </h4>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-graphite">
                        {service.shortSummary}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-muted">
                        {service.targetClients}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:col-span-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-slate">{activeService.title}</span>
              <button
                type="button"
                aria-pressed={blueprintMode}
                onClick={() => setBlueprintMode((prev) => !prev)}
                className={cn(
                  'inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 font-mono text-[11px] transition-colors cursor-pointer',
                  blueprintMode
                    ? 'border-sky bg-sky text-white'
                    : 'border-hairline-strong bg-canvas text-slate hover:border-sky',
                )}
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{blueprintMode ? 'View architectural photo' : 'Inspect blueprint'}</span>
              </button>
            </div>
            <MediaFrame
              kind="image"
              aspectRatio="4/3"
              src={activeService.imageSrc}
              forceBlueprint={blueprintMode}
              blueprintVariant={activeService.blueprintVariant}
              slotTitle={activeService.title}
              assetDirectory="/public/assets/images/services/"
              specification={activeService.overview}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
