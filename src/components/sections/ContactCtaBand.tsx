import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { Magnetic } from '@/components/motion/Magnetic';

export interface ContactCtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  surface?: 'canvas' | 'offwhite' | 'stone';
}

/**
 * Editorial closing invitation band linking directly to the project inquiry workflow.
 */
export function ContactCtaBand({
  eyebrow = 'Project consultation',
  title = 'Preparing a residential or structural commission?',
  description = 'Share site location, architectural stage, and structural scope to open a feasibility conversation with Sakric Construction.',
  surface = 'stone',
}: ContactCtaBandProps) {
  return (
    <Section surface={surface} spacing="lg" bordered>
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Heading as="h2" scale="eyebrow">
              {eyebrow}
            </Heading>
            <Heading as="h3" scale="title" className="mt-3 max-w-3xl">
              {title}
            </Heading>
            <Text variant="lead" className="mt-4 max-w-xl">
              {description}
            </Text>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <Magnetic strength={0.18}>
              <ButtonLink to="/contact" variant="cta" size="lg">
                <span>Start brief</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Magnetic>
            <ButtonLink to="/projects" variant="secondary" size="lg">
              View archive
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
