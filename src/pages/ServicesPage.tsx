import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { SERVICES_DEMO_DATA } from '@/data/services';

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services overview (demo specification)"
        title="Integrated building & structural engineering capabilities."
        lead="Explore our core construction disciplines across custom residential builds, structural concrete, adaptive reuse, and BIM pre-construction."
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="divide-y divide-hairline border-t border-hairline">
            {SERVICES_DEMO_DATA.map((service) => (
              <div key={service.slug} className="grid items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <MediaFrame
                    kind="image"
                    aspectRatio="4/3"
                    compact
                    src={service.imageSrc}
                    blueprintVariant={service.blueprintVariant}
                    slotTitle={`${service.code} · ${service.title}`}
                    assetDirectory={`/public/assets/images/services/${service.slug}/`}
                    specification={service.shortSummary}
                  />
                </div>

                <div className="lg:col-span-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-sky">{service.code}</span>
                    <span className="font-mono text-[11px] text-muted">
                      Demo service specification
                    </span>
                  </div>

                  <Heading as="h2" scale="section" className="mt-2">
                    {service.title}
                  </Heading>
                  <Text variant="body" className="mt-3">
                    {service.overview}
                  </Text>

                  <div className="my-6 grid gap-3 border-y border-hairline py-5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-graphite">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas px-4 text-sm font-medium text-charcoal transition-colors hover:border-sky hover:text-sky"
                  >
                    <span>Inspect service specification</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="canvas" />
    </>
  );
}
