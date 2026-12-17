import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { INSIGHTS_DEMO_DATA } from '@/data/practice';

const INSIGHT_COVERS = [
  '/assets/images/services/structural-craft.jpg',
  '/assets/images/prj-02/cantilevered-hillside.jpg',
  '/assets/images/prj-03/timber-steel-studio.jpg',
] as const;

export function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & technical briefs"
        title="Field research, structural tolerances, and buildability notes."
        lead="Editorial technical briefs demonstrating the Sakric Construction publication format. Ready for verified company case studies and engineering articles."
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            {INSIGHTS_DEMO_DATA.map((article, index) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group flex flex-col justify-between transition-transform duration-[var(--duration-base)] hover:-translate-y-[2px]"
              >
                <div>
                  <MediaFrame
                    kind="image"
                    aspectRatio="16/10"
                    compact
                    src={INSIGHT_COVERS[index % INSIGHT_COVERS.length]}
                    blueprintVariant={
                      index === 0 ? 'detail-joint' : index === 1 ? 'section' : 'structural-grid'
                    }
                    slotTitle={article.category}
                    assetDirectory={`/public/assets/images/insights/${article.code.toLowerCase()}/`}
                    specification={article.title}
                  />

                  <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-sky">
                    <span>{article.code}</span>
                    <span className="text-muted">{article.readTime}</span>
                  </div>

                  <Heading as="h2" scale="card" className="mt-2 group-hover:text-slate">
                    {article.title}
                  </Heading>

                  <Text variant="muted" className="mt-2">
                    {article.excerpt}
                  </Text>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[11px] text-muted">
                  <span>{article.statusLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="canvas" />
    </>
  );
}
