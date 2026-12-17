import { ButtonLink, Card, Container, Heading, Section, Text } from '@/components/ui';

export function NotFoundPage() {
  return (
    <Section surface="canvas" spacing="lg">
      <Container size="narrow">
        <Card surface="offwhite" padding="lg">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate">
            ERROR 404 · UNMAPPED ROUTE
          </p>
          <Heading as="h1" scale="title" className="mt-4">
            Page not found.
          </Heading>
          <Text variant="body" className="mt-4 max-w-lg">
            The requested architectural route does not exist or has moved. Navigate back to the
            homepage or explore our core practice pages below.
          </Text>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/" variant="primary">
              Return Home
            </ButtonLink>
            <ButtonLink to="/projects" variant="secondary">
              View Projects
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              Contact Us
            </ButtonLink>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
