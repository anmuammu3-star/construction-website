import { Card, Container, Divider, Heading, Section, Text } from '@/components/ui';
import { PageHero } from '@/components/sections/PageHero';
import { BRAND_CONFIG } from '@/config/brand';

export function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL & DATA GOVERNANCE (DEMO TEMPLATE)"
        title="Privacy Policy"
        lead={`Draft privacy governance framework for ${BRAND_CONFIG.name}, subject to final legal review prior to production launch.`}
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container size="narrow">
          <Card surface="canvas" padding="lg">
            <div className="flex flex-col gap-6">
              <div>
                <Heading as="h2" scale="card">
                  1. Information Collected via Project Inquiries
                </Heading>
                <Text variant="body" className="mt-2 text-sm">
                  When the Supabase backend is configured and a user submits a brief on the Contact
                  page, submitted fields (full name, email, organization, site location, scope, and
                  project message) are stored strictly for project feasibility review.
                </Text>
              </div>
              <Divider />
              <div>
                <Heading as="h2" scale="card">
                  2. Purpose &amp; Data Minimization
                </Heading>
                <Text variant="body" className="mt-2 text-sm">
                  No third-party advertising trackers are embedded in this application foundation.
                  Submitted inquiry records are never sold or shared with unrelated parties.
                </Text>
              </div>
              <Divider />
              <div>
                <Heading as="h2" scale="card">
                  3. Verification Notice
                </Heading>
                <Text variant="body" className="mt-2 text-sm">
                  Registered legal entity address, data protection officer contact, and statutory
                  jurisdiction clauses will be finalized upon client legal sign-off.
                </Text>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
