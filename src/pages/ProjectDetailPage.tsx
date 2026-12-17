import { Link, useParams } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Divider } from '@/components/ui/Divider';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PageHero } from '@/components/sections/PageHero';
import { ProjectGallery } from '@/components/sections/ProjectGallery';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { DEMO_PROJECT_COMMISSIONS, getDemoProjectBySlug } from '@/data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getDemoProjectBySlug(slug);

  if (!project) {
    return (
      <Section surface="canvas" spacing="lg">
        <Container size="narrow">
          <Heading as="h1" scale="title">
            Project blueprint not found.
          </Heading>
          <Text variant="body" className="mt-3">
            Return to the portfolio archive to browse active demo blueprints.
          </Text>
          <div className="mt-6">
            <ButtonLink to="/projects" variant="primary">
              Return to Projects
            </ButtonLink>
          </div>
        </Container>
      </Section>
    );
  }

  const related = DEMO_PROJECT_COMMISSIONS.filter((item) => item.slug !== project.slug).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`${project.code} · ${project.statusLabel}`}
        title={project.title}
        lead={project.summary}
        backLink={{ label: 'Back to Project Archive', to: '/projects' }}
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ProjectGallery
                projectCode={project.code}
                projectTitle={project.title}
                imageSrc={project.imageSrc}
                initialVariant={project.blueprintVariant}
              />

              <Card surface="canvas" padding="lg" className="mt-8">
                <Heading as="h2" scale="card">
                  Structural System &amp; Execution Sequence
                </Heading>
                <Text variant="body" className="mt-3 text-sm">
                  {project.structuralScope}
                </Text>
                <Divider className="my-5" />
                <div className="grid gap-5 sm:grid-cols-3">
                  {project.phases.map((phase) => (
                    <div key={phase.stage} className="border-t-2 border-slate pt-3">
                      <p className="font-mono text-xs font-medium text-slate">{phase.stage}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-graphite">{phase.note}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-4">
              <Card surface="canvas" padding="lg">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  PROJECT DOSSIER (DEMO)
                </p>
                <dl className="mt-4 flex flex-col divide-y divide-hairline">
                  {project.specifications.map((spec) => (
                    <div key={spec.label} className="py-3">
                      <dt className="font-mono text-[11px] text-muted">{spec.label}</dt>
                      <dd className="mt-1 text-sm font-medium text-charcoal">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>

              <Card surface="canvas" padding="lg">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  RELATED BLUEPRINTS
                </p>
                <div className="mt-3 flex flex-col divide-y divide-hairline">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/projects/${item.slug}`}
                      className="flex items-center justify-between py-3 text-sm font-medium text-charcoal transition-colors hover:text-slate"
                    >
                      <span>{item.title}</span>
                      <span className="font-mono text-xs text-muted">{item.code}</span>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCtaBand surface="canvas" />
    </>
  );
}
