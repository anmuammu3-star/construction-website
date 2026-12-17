import { Card, Container, Divider, Heading, Section, Text } from '@/components/ui';
import { PageHero } from '@/components/sections/PageHero';
import { BRAND_CONFIG } from '@/config/brand';

export function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL & SITE USAGE (DEMO TEMPLATE)"
        title="Terms of Use"
        lead={`Draft terms governing use of the ${BRAND_CONFIG.name} digital platform, subject to final client legal review.`}
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container size="narrow">
          <Card surface="canvas" padding="lg">
            <div className="flex flex-col gap-6">
              <div>
                <Heading as="h2" scale="card">
                  1. Informational Nature &amp; Demo Content Notice
                </Heading>
                <Text variant="body" className="mt-2 text-sm">
                  Content marked as demo or blueprint—including the temporary brand experience marker
                  (&ldquo;Since 2013&rdquo;) and 3D structural massing stages—is provided for
                  architectural demonstration only and does not constitute an engineering
                  certification or binding construction quotation.
                </Text>
              </div>
              <Divider />
              <div>
                <Heading as="h2" scale="card">
                  2. Intellectual Property
                </Heading>
                <Text variant="body" className="mt-2 text-sm">
                  Architectural drawings, 3D assemblies, and verified media uploaded to this domain
                  remain the intellectual property of {BRAND_CONFIG.name} and respective design
                  collaborators.
                </Text>
              </div>
              <Divider />
              <div>
                <Heading as="h2" scale="card">
                  3. Formal Construction Contracts
                </Heading>
                <Text variant="body" className="mt-2 text-sm">
                  All construction, engineering, and pre-construction engagements are governed
                  exclusively by executed project agreements and verified structural drawings.
                </Text>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
