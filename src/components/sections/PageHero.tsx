import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  backLink?: { readonly label: string; readonly to: string };
  aside?: ReactNode;
}

/**
 * Shared architectural editorial hero header for inner pages.
 */
export function PageHero({ eyebrow, title, lead, backLink, aside }: PageHeroProps) {
  return (
    <Section
      surface="canvas"
      spacing="md"
      className="bg-gradient-to-b from-[#ebf5fb]/85 via-canvas to-canvas"
    >
      <Container>
        {backLink && (
          <Link
            to={backLink.to}
            className="mb-6 inline-flex min-h-[36px] items-center gap-2 font-mono text-xs text-slate transition-colors hover:text-sky"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLink.label}</span>
          </Link>
        )}

        <div className="grid items-end gap-8 border-b border-hairline pb-8 lg:grid-cols-12 lg:pb-10">
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-10'}>
            <p className="font-mono text-xs font-medium text-sky">{eyebrow}</p>
            <Heading as="h1" scale="title" className="mt-3 max-w-4xl">
              {title}
            </Heading>
            <Text variant="lead" className="mt-4 max-w-2xl">
              {lead}
            </Text>
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </Container>
    </Section>
  );
}
