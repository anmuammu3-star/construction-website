import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PictureDevelops } from '@/components/motion/PictureDevelops';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { BRAND_CONFIG } from '@/config/brand';

const VERIFICATION_ITEMS: readonly { readonly item: string; readonly status: string }[] = [
  { item: 'Company Legal Name & Registration', status: 'Pending client confirmation' },
  { item: 'Founding Year ("Since 2013" Demo)', status: 'Subject to client verification' },
  { item: 'Completed Project Metrics & Awards', status: 'Omitted until verified' },
  { item: 'Leadership Bios & Portraits', status: 'Role slots prepared on /team' },
  { item: 'Site Footage & Architectural Photography', status: 'Asset slots prepared in /public/assets/' },
] as const;

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About us · Since ${BRAND_CONFIG.establishedYear} (demo)`}
        title={`${BRAND_CONFIG.name} — Structural clarity in residential and architectural building.`}
        lead="Established Since 2013 (demo content, subject to client verification). Built around disciplined engineering coordination, transparent cost control, and architectural permanence."
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <PictureDevelops>
                <MediaFrame
                  kind="image"
                  aspectRatio="16/10"
                  src="/assets/images/studio/architectural-desk.jpg"
                  blueprintVariant="site-plan"
                  slotTitle="Studio & Site Practice Overview"
                  assetDirectory="/public/assets/images/studio/"
                  specification="Verified architectural studio or site supervision photograph to be supplied by Sakric Construction."
                />
              </PictureDevelops>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-6">
              <Heading as="h2" scale="section">
                Built around engineering accountability.
              </Heading>
              <Text variant="body">
                Sakric Construction approaches every commission as a structural and architectural
                collaboration. Rather than separating feasibility, engineering coordination, and site
                execution into disconnected silos, our workflow maintains continuity from geotechnical
                investigation through envelope commissioning.
              </Text>
              <Text variant="body">
                To uphold strict factual accuracy during this website build, no synthetic completed
                project counts, fabricated awards, or invented client quotes are published. Every
                historical claim remains marked for client verification.
              </Text>
              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink to="/team" variant="primary">
                  <span>Leadership Structure</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/quality-safety" variant="secondary">
                  Quality &amp; Safety Standards
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="verification" surface="stone" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[13px] font-medium text-slate">Practice pillars</p>
              <Heading as="h2" scale="section" className="mt-3">
                Three operational commitments.
              </Heading>
              <ul className="mt-6 divide-y divide-hairline-strong/60 border-y border-hairline-strong/60 text-[15px] text-graphite">
                <li className="py-4">
                  <strong className="font-display block text-base text-charcoal">
                    Dimensional precision
                  </strong>
                  Pre-pour total-station verification and BIM clash resolution before concrete or
                  steel fabrication.
                </li>
                <li className="py-4">
                  <strong className="font-display block text-base text-charcoal">
                    Open-book clarity
                  </strong>
                  Milestone-based schedules and transparent trade tendering aligned with design
                  intent.
                </li>
                <li className="py-4">
                  <strong className="font-display block text-base text-charcoal">
                    Material longevity
                  </strong>
                  Envelope waterproofing, thermal continuity, and field-tested structural joints.
                </li>
              </ul>
            </div>

            <div className="rounded-[var(--radius-xs)] border border-hairline bg-canvas p-7 sm:p-9 lg:col-span-7">
              <p className="font-mono text-[13px] font-medium text-sky">
                Client verification checklist
              </p>
              <Heading as="h3" scale="card" className="mt-2">
                Items reserved for official client sign-off
              </Heading>
              <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
                {VERIFICATION_ITEMS.map((entry) => (
                  <li
                    key={entry.item}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                  >
                    <span className="text-[15px] font-medium text-charcoal">{entry.item}</span>
                    <span className="font-mono text-[13px] text-slate">{entry.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="offwhite" />
    </>
  );
}
