import { ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PictureDevelops } from '@/components/motion/PictureDevelops';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { QUALITY_SAFETY_GATES } from '@/data/practice';

export function QualitySafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & safety governance"
        title="Stage-gated structural inspection and active site safety."
        lead="Architectural permanence and worker safety are governed through mandatory field hold points rather than informal end-of-project walk-throughs."
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="grid divide-y divide-hairline border-y border-hairline lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {QUALITY_SAFETY_GATES.map((gate) => (
              <div
                key={gate.code}
                className="flex flex-col justify-between py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] font-medium text-sky">{gate.code}</span>
                    <ShieldCheck className="h-4 w-4 text-slate" aria-hidden="true" />
                  </div>
                  <Heading as="h2" scale="card" className="mt-4">
                    {gate.title}
                  </Heading>
                  <Text variant="body" className="mt-3 text-[15px]">
                    {gate.description}
                  </Text>
                </div>

                <ul className="mt-6 flex flex-col gap-2.5 border-t border-hairline pt-5 text-[15px] text-graphite">
                  {gate.checkpoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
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
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PictureDevelops>
                <MediaFrame
                  kind="image"
                  aspectRatio="16/9"
                  src="/assets/images/chapters/ch-02-concrete-frame.jpg"
                  blueprintVariant="detail-joint"
                  slotTitle="Site Safety & Inspection Protocol Documentation"
                  assetDirectory="/public/assets/images/chapters/"
                  specification="Verified concrete curing, formwork bracing, and structural inspection log."
                />
              </PictureDevelops>
            </div>
            <div className="lg:col-span-5">
              <Heading as="h2" scale="eyebrow">
                Verification note
              </Heading>
              <Heading as="h3" scale="section" className="mt-3">
                Certifications published only upon verified documentation.
              </Heading>
              <Text variant="body" className="mt-4">
                Official ISO, local building authority, or safety accreditation certificates for
                Sakric Construction will be linked in this section once verified client documents are
                supplied. No unverified accreditation numbers are claimed.
              </Text>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="offwhite" />
    </>
  );
}
