import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { PageHero } from '@/components/sections/PageHero';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { DEMO_PROJECT_COMMISSIONS } from '@/data/projects';
import {
  fetchVerifiedProjects,
  type ProjectCatalogResult,
} from '@/features/projects/projectsService';

/**
 * Portfolio route backed by Neon PostgreSQL `projects` table, paired with clearly labelled
 * Demo Commission Blueprints until verified client builds are uploaded.
 */
export function ProjectsPage() {
  const [catalog, setCatalog] = useState<ProjectCatalogResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    fetchVerifiedProjects()
      .then((result) => {
        if (active) setCatalog(result);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHero
        eyebrow="PORTFOLIO ARCHIVE · DEMO BLUEPRINTS"
        title="Architectural commissions & structural blueprints."
        lead="Verified company builds load directly from Neon PostgreSQL once approved. Below are clearly labelled demo commission blueprints demonstrating the individual project layout."
      />

      {!loading && catalog && catalog.projects.length > 0 && (
        <Section surface="offwhite" spacing="md" bordered>
          <Container>
            <Badge variant="slate">VERIFIED DATABASE PROJECTS</Badge>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {catalog.projects.map((project) => (
                <Card key={project.id} surface="canvas" interactive>
                  <MediaFrame
                    kind="image"
                    aspectRatio="16/10"
                    compact
                    src={project.image_url ?? undefined}
                    alt={project.title}
                    slotTitle={project.title}
                    assetDirectory="/public/assets/images/"
                    specification={project.structural_scope ?? project.typology}
                    className="mb-4"
                  />
                  <div className="flex items-center justify-between font-mono text-xs text-slate">
                    <span>{project.typology}</span>
                    <span>{project.completion_year ?? 'IN PROGRESS'}</span>
                  </div>
                  <Heading as="h2" scale="card" className="mt-3">
                    {project.title}
                  </Heading>
                  <p className="mt-1 text-xs text-muted">{project.location}</p>
                  {project.summary && (
                    <Text variant="muted" className="mt-3">
                      {project.summary}
                    </Text>
                  )}
                </Card>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-medium text-slate">
                {catalog?.source === 'unconfigured'
                  ? 'Database catalog unconfigured · Showing demo architectural studies'
                  : 'No verified project records yet · Showing demo architectural studies'}
              </p>
              <p className="mt-1 text-xs text-graphite">
                Zero fabricated project histories or metrics. Select any commission to inspect full
                drawings and execution phases.
              </p>
            </div>
            <Badge variant="outline">Subject to verification</Badge>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {DEMO_PROJECT_COMMISSIONS.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group block transition-transform duration-[var(--duration-base)] hover:-translate-y-[2px]"
              >
                <MediaFrame
                  kind="image"
                  aspectRatio="16/10"
                  compact
                  src={project.imageSrc}
                  blueprintVariant={project.blueprintVariant}
                  slotTitle={`${project.code} · ${project.title}`}
                  assetDirectory={`/public/assets/images/${project.code.toLowerCase()}/`}
                  specification={project.structuralScope}
                />

                <div className="mt-5 flex items-start justify-between gap-4 border-b border-hairline pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-sky">
                      <span>{project.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.typology}</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-charcoal transition-colors group-hover:text-slate">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-graphite">{project.summary}</p>
                    <p className="mt-3 font-mono text-[11px] text-muted">{project.statusLabel}</p>
                  </div>
                  <ArrowUpRight
                    className="mt-1.5 h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                    aria-hidden="true"
                  />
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
