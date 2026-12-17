import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Divider } from '@/components/ui/Divider';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { getServiceBySlug, SERVICES_DEMO_DATA } from '@/data/services';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <Section surface="canvas" spacing="lg">
        <Container size="narrow">
          <Heading as="h1" scale="title">
            Service specification not found.
          </Heading>
          <Text variant="body" className="mt-3">
            The requested capability route does not match an active service blueprint.
          </Text>
          <div className="mt-6">
            <ButtonLink to="/services" variant="primary">
              Return to Services Overview
            </ButtonLink>
          </div>
        </Container>
      </Section>
    );
  }

  const otherServices = SERVICES_DEMO_DATA.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow={`${service.code} · Service specification (demo)`}
        title={service.title}
        lead={service.overview}
        backLink={{ label: 'Back to All Services', to: '/services' }}
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MediaFrame
                kind="image"
                aspectRatio="16/10"
                src={service.imageSrc}
                blueprintVariant={service.blueprintVariant}
                slotTitle={`${service.title} — Field Documentation`}
                assetDirectory={`/public/assets/images/services/${service.slug}/`}
                specification="Verified architectural & site photography for this discipline."
              />

              <Card surface="canvas" padding="lg" className="mt-8">
                <Heading as="h2" scale="card">
                  Core Engineering Deliverables
                </Heading>
                <Divider className="my-4" />
                <ul className="flex flex-col gap-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-graphite">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <Card surface="canvas" padding="lg">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  STRUCTURAL FOCUS
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {service.structuralFocus.map((focus) => (
                    <li
                      key={focus}
                      className="border-b border-hairline pb-3 text-sm font-medium text-charcoal last:border-b-0 last:pb-0"
                    >
                      {focus}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card surface="canvas" padding="lg">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  IDEAL COMMISSIONS
                </p>
                <Text variant="body" className="mt-3 text-sm">
                  {service.targetClients}
                </Text>
                <div className="mt-6">
                  <ButtonLink to="/contact" variant="primary" className="w-full">
                    <span>Discuss This Scope</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Card>

              <Card surface="canvas" padding="lg">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  OTHER CAPABILITIES
                </p>
                <div className="mt-3 flex flex-col divide-y divide-hairline">
                  {otherServices.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className="flex items-center justify-between py-3 text-sm font-medium text-charcoal transition-colors hover:text-slate"
                    >
                      <span>{item.title}</span>
                      <span className="font-mono text-xs text-muted">{item.code}</span>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="canvas" />
    </>
  );
}
