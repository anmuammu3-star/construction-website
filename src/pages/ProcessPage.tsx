import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Divider } from '@/components/ui/Divider';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PageHero } from '@/components/sections/PageHero';
import { FromGroundToGreatness } from '@/components/storytelling/FromGroundToGreatness';
import { ConstructionEstimator } from '@/components/sections/ConstructionEstimator';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { DOCUMENTARY_STAGES } from '@/data/constructionStory';

/**
 * Construction Process page hosting the full 7-stage "FROM GROUND TO GREATNESS"
 * documentary sequence followed by an engineering phase reference index.
 */
export function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Construction methodology · 7 phases"
        title="From Ground to Greatness: how a residence rises in sequence."
        lead="Scroll through our continuous 7-stage architectural documentary below, tracking a single residential plot from undisturbed earth to finished structure and landscaping."
      />

      <FromGroundToGreatness eyebrowLabel="Documentary sequence · 01 to 07" />

      <ConstructionEstimator />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="max-w-2xl">
            <Heading as="h2" scale="eyebrow">
              TECHNICAL STAGE BREAKDOWN
            </Heading>
            <Heading as="h3" scale="title" className="mt-3">
              Stage-by-stage field &amp; Blender GLB specification.
            </Heading>
            <Text variant="body" className="mt-3">
              Each stage corresponds to an independent modular `.glb` asset slot documented in{' '}
              <code className="font-mono text-xs">/public/assets/models/BLENDER_ASSET_SPEC.md</code>.
            </Text>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {DOCUMENTARY_STAGES.map((stage) => (
              <Card key={stage.code} surface="canvas" padding="lg">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-slate">
                    STAGE {stage.code} · {stage.discipline.toUpperCase()}
                  </span>
                  <span className="font-mono text-[10px] text-muted">{stage.glbPath}</span>
                </div>
                <Heading as="h4" scale="card" className="mt-3">
                  {stage.title}
                </Heading>
                <Text variant="body" className="mt-2 text-sm">
                  {stage.narrative}
                </Text>
                <Divider className="my-4" />
                <ul className="flex flex-col gap-1.5 text-xs text-graphite">
                  {stage.fieldDetails.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="canvas" />
    </>
  );
}
