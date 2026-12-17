import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { EXPERTISE_DOMAINS } from '@/data/practice';

export function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Technical expertise"
        title="Structural, geotechnical, and building-envelope disciplines."
        lead="Every architectural surface relies on invisible structural precision underneath. Explore the core engineering domains coordinated across Sakric Construction commissions."
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="grid divide-y divide-hairline border-y border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
            {EXPERTISE_DOMAINS.map((domain, index) => (
              <div
                key={domain.code}
                className="flex flex-col justify-between p-7 sm:p-9 md:nth-[n+3]:border-t md:nth-[n+3]:border-hairline"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-sky">{domain.code}</span>
                    <span className="font-mono text-[11px] text-muted">
                      Discipline 0{index + 1}
                    </span>
                  </div>
                  <Heading as="h2" scale="section" className="mt-3">
                    {domain.title}
                  </Heading>
                  <Text variant="body" className="mt-3 text-sm">
                    {domain.summary}
                  </Text>
                </div>
                <ul className="mt-6 flex flex-col gap-2.5 border-t border-hairline pt-5">
                  {domain.disciplines.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-graphite">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Heading as="h2" scale="eyebrow">
                Field coordination
              </Heading>
              <Heading as="h3" scale="title" className="mt-3">
                BIM-to-site dimensional continuity.
              </Heading>
              <Text variant="body" className="mt-4">
                Structural steel plates, MEP penetrations, and concrete slab recesses are verified
                digitally before formwork is erected, minimizing field rework and protecting
                architectural proportions.
              </Text>
            </div>
            <div className="lg:col-span-7">
              <MediaFrame
                kind="image"
                aspectRatio="16/9"
                src="/assets/images/services/structural-craft.jpg"
                blueprintVariant="structural-grid"
                slotTitle="Structural Grid & Slab Penetration Coordination"
                assetDirectory="/public/assets/images/expertise/"
                specification="Verified site engineering detail or structural survey documentation."
              />
            </div>
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="offwhite" />
    </>
  );
}
