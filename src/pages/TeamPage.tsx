import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PictureDevelops } from '@/components/motion/PictureDevelops';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { TEAM_ROLE_SLOTS } from '@/data/practice';

const STUDIO_VISUALS = [
  '/assets/images/studio/architectural-desk.jpg',
  '/assets/images/prj-03/timber-steel-studio.jpg',
  '/assets/images/chapters/ch-01-substructure.jpg',
  '/assets/images/services/structural-craft.jpg',
] as const;

export function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & practice structure (demo slots)"
        title="Engineering, site supervision, and pre-construction leadership."
        lead="Role architecture ready for verified Sakric Construction leadership portraits, credentials, and biographies. No fictional names or biographies are invented."
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
            <p className="text-[15px] text-graphite">
              Functional organizational roles awaiting verified client leadership profiles.
            </p>
            <Badge variant="outline">No invented personnel</Badge>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {TEAM_ROLE_SLOTS.map((member, idx) => (
              <div key={member.code} className="grid items-start gap-6 border-b border-hairline pb-8 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <PictureDevelops>
                    <MediaFrame
                      kind="image"
                      aspectRatio="4/3"
                      compact
                      src={STUDIO_VISUALS[idx % STUDIO_VISUALS.length]}
                      blueprintVariant="detail-joint"
                      slotTitle={member.roleTitle}
                      assetDirectory={`/public/assets/images/team/${member.code.toLowerCase()}/`}
                      specification="Verified leadership portrait awaiting client upload."
                    />
                  </PictureDevelops>
                </div>
                <div className="flex h-full flex-col justify-between sm:col-span-7">
                  <div>
                    <span className="font-mono text-[13px] text-sky">
                      {member.code} · {member.department}
                    </span>
                    <Heading as="h2" scale="card" className="mt-2">
                      {member.roleTitle}
                    </Heading>
                    <Text variant="body" className="mt-2 text-[15px]">
                      {member.responsibilitySummary}
                    </Text>
                  </div>
                  <p className="mt-4 font-mono text-[13px] text-muted">{member.status}</p>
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
