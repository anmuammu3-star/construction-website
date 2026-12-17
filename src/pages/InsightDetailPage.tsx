import { useParams } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PictureDevelops } from '@/components/motion/PictureDevelops';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { getInsightBySlug, INSIGHTS_DEMO_DATA } from '@/data/practice';

const DETAIL_COVERS = [
  '/assets/images/services/structural-craft.jpg',
  '/assets/images/prj-02/cantilevered-hillside.jpg',
  '/assets/images/prj-03/timber-steel-studio.jpg',
] as const;

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getInsightBySlug(slug);

  if (!article) {
    return (
      <Section surface="canvas" spacing="lg">
        <Container size="narrow">
          <Heading as="h1" scale="title">
            Article not found.
          </Heading>
          <Text variant="body" className="mt-3">
            Return to the Insights index to read available technical briefs.
          </Text>
          <div className="mt-6">
            <ButtonLink to="/insights" variant="primary">
              Return to Insights
            </ButtonLink>
          </div>
        </Container>
      </Section>
    );
  }

  const coverIndex = INSIGHTS_DEMO_DATA.findIndex((i) => i.slug === article.slug);
  const coverSrc = DETAIL_COVERS[Math.max(0, coverIndex) % DETAIL_COVERS.length];

  return (
    <>
      <PageHero
        eyebrow={`${article.code} · ${article.category} · ${article.statusLabel}`}
        title={article.title}
        lead={article.excerpt}
        backLink={{ label: 'Back to Insights', to: '/insights' }}
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container size="narrow">
          <PictureDevelops className="overflow-hidden rounded-[var(--radius-xs)] border border-hairline">
            <img
              src={coverSrc}
              width={1600}
              height={900}
              alt={article.title}
              loading="eager"
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </PictureDevelops>

          <p className="mt-6 border-b border-hairline pb-4 font-mono text-[13px] text-sky">
            {article.readTime}
          </p>

          <div className="mt-8 flex flex-col gap-10">
            {article.sections.map((section) => (
              <div key={section.heading}>
                <Heading as="h2" scale="card">
                  {section.heading}
                </Heading>
                <Text variant="body" className="mt-3 max-w-[62ch]">
                  {section.body}
                </Text>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="canvas" />
    </>
  );
}
