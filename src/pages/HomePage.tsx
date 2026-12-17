import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { AnimatedMetric } from '@/components/motion/AnimatedMetric';
import { ClipReveal } from '@/components/motion/ClipReveal';
import { Magnetic } from '@/components/motion/Magnetic';
import { PhotoChapters } from '@/components/motion/PhotoChapters';
import { PictureDevelops } from '@/components/motion/PictureDevelops';
import { SplitTextReveal } from '@/components/motion/SplitTextReveal';
import { StaggerGrid } from '@/components/motion/StaggerGrid';
import { WordHighlight } from '@/components/motion/WordHighlight';
import { FromGroundToGreatness } from '@/components/storytelling/FromGroundToGreatness';
import { HorizontalPortfolioRail } from '@/components/sections/HorizontalPortfolioRail';
import { ServicesShowcaseSection } from '@/components/sections/ServicesShowcaseSection';
import { ContactCtaBand } from '@/components/sections/ContactCtaBand';
import { BRAND_CONFIG } from '@/config/brand';
import { DOCUMENTARY_STAGES } from '@/data/constructionStory';
import { EXECUTION_CHAPTERS } from '@/data/executionChapters';
import {
  EXPERTISE_DOMAINS,
  INSIGHTS_DEMO_DATA,
  TESTIMONIAL_SLOTS,
  WHY_CHOOSE_COMPARISONS,
} from '@/data/practice';

const STATEMENT_SEGMENTS = [
  { text: 'Architecture endures only as accurately as' },
  { text: 'the structure beneath it,', accent: true },
  { text: 'carried cleanly from geotechnical sounding through to envelope commissioning.' },
] as const;

export function HomePage() {
  const leadArticle = INSIGHTS_DEMO_DATA[0];
  const secondaryArticles = INSIGHTS_DEMO_DATA.slice(1);

  return (
    <>
      {/* Screen 1: Open-Sky Diagonal Architectural Facade Hero (Concreta-inspired light Arctic composition) */}
      <Section
        surface="canvas"
        spacing="none"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#ebf5fb]"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[34%] z-0 md:inset-0">
          <img
            src="/assets/images/hero/diagonal-facade.jpg"
            width={1600}
            height={900}
            alt="Soaring white concrete vertical fins and deep Arctic slate-blue glass curtain wall rising diagonally into open pale sky"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-right-bottom md:object-center"
          />
          {/* Subtle sky atmospheric fade at far left (desktop) and upper sky (mobile) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#ebf5fb] via-[#ebf5fb]/80 via-35% to-transparent md:w-[62%] md:bg-gradient-to-r md:from-[#edf6fc]/95 md:via-[#edf6fc]/75 md:to-transparent"
          />
        </div>

        <Container className="relative z-10 flex flex-1 flex-col justify-start pb-24 pt-24 sm:justify-center sm:pb-32 sm:pt-32">
          <div className="max-w-[540px]">
            <p className="font-mono text-[13px] font-medium text-slate">
              {BRAND_CONFIG.name} · Since {BRAND_CONFIG.establishedYear} (demo)
            </p>

            <SplitTextReveal
              as="h1"
              immediate
              reversible={false}
              delay={0.08}
              text="Crafting quality structures for a lasting future."
              className="mt-3 font-display text-[clamp(2.35rem,4.8vw,4.15rem)] font-medium leading-[1.03] tracking-[-0.035em] text-charcoal text-balance"
            />

            <Text
              variant="lead"
              className="mt-5 max-w-[44ch] text-[16px] leading-[1.6] text-slate sm:text-[18px]"
            >
              Our engineering and site supervision practice brings structural discipline to private
              residential, commercial, and architectural builds.
            </Text>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Magnetic strength={0.18}>
                <ButtonLink
                  to="/contact"
                  variant="cta"
                  size="lg"
                  className="rounded-full px-7 shadow-[var(--shadow-card)]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Get in touch</span>
                </ButtonLink>
              </Magnetic>

              <a
                href="#services-showcase"
                className="group inline-flex min-h-[44px] items-center gap-2 font-display text-sm font-medium text-charcoal transition-colors hover:text-sky"
              >
                <span>What we build</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Container>

        {/* Diagonal architectural sky wedge sweeping smoothly into Section 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 -mt-14 h-16 w-full bg-surface sm:-mt-20 sm:h-24"
          style={{ clipPath: 'polygon(0 28%, 100% 92%, 100% 100%, 0% 100%)' }}
        />
      </Section>

      {/* Screen 2: Scroll-Scrubbed Practice Statement (`word-highlight`) & Developing Studio Frame */}
      <Section id="brand-intro" surface="stone" spacing="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Heading as="h2" scale="eyebrow">
                Practice philosophy
              </Heading>

              <WordHighlight segments={STATEMENT_SEGMENTS} className="mt-4" />

              <div className="mt-10 grid gap-6 border-y border-hairline-strong/70 py-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-hairline-strong/70">
                <div className="sm:pr-6">
                  <p className="font-mono text-[13px] text-slate">Founded (demo)</p>
                  <p className="mt-1.5 font-display text-3xl font-medium tracking-tight text-charcoal">
                    <AnimatedMetric value={BRAND_CONFIG.establishedYear} />
                  </p>
                  <p className="mt-1 text-[13px] text-graphite">Subject to verification</p>
                </div>
                <div className="sm:px-6">
                  <p className="font-mono text-[13px] text-slate">Build sequence</p>
                  <p className="mt-1.5 font-display text-3xl font-medium tracking-tight text-charcoal">
                    <AnimatedMetric value={DOCUMENTARY_STAGES.length} padZero={2} />
                  </p>
                  <p className="mt-1 text-[13px] text-graphite">Site prep to handover</p>
                </div>
                <div className="sm:pl-6">
                  <p className="font-mono text-[13px] text-slate">Core scopes</p>
                  <p className="mt-1.5 font-display text-3xl font-medium tracking-tight text-charcoal">
                    <AnimatedMetric value={EXPERTISE_DOMAINS.length} padZero={2} />
                  </p>
                  <p className="mt-1 text-[13px] text-graphite">In-house supervision</p>
                </div>
              </div>

              <div className="mt-8">
                <Magnetic strength={0.15}>
                  <ButtonLink to="/about" variant="secondary" size="md">
                    Read practice overview
                  </ButtonLink>
                </Magnetic>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PictureDevelops className="overflow-hidden rounded-[var(--radius-xs)] border border-hairline-strong/60 bg-canvas">
                <img
                  src="/assets/images/studio/architectural-desk.jpg"
                  width={1600}
                  height={900}
                  alt="Sunlit architectural practice table with structural scale house models and rolled blueprints"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </PictureDevelops>
            </div>
          </div>
        </Container>
      </Section>

      {/* Screens 3-5: Interactive 3D Construction Documentary */}
      <FromGroundToGreatness />

      {/* Screens 6-8: Sticky Photographic Execution Chapters (`photo-chapters`) */}
      <PhotoChapters
        eyebrow="Field execution sequence"
        heading="How architectural tolerances hold across four critical stages"
        chapters={EXECUTION_CHAPTERS}
      />

      {/* Screen 9: Interactive Services Peek-List Ledger */}
      <ServicesShowcaseSection />

      {/* Screens 10-11: Pinned Horizontal Portfolio Dossier */}
      <HorizontalPortfolioRail />

      {/* Screen 12: Technical Expertise & Comparison Specification Matrix */}
      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Heading as="h2" scale="eyebrow">
                Engineering domains &amp; standards
              </Heading>
              <SplitTextReveal
                as="h3"
                text="Disciplined structural oversight from footing to handover"
                className="mt-3 font-display text-[clamp(1.95rem,3.6vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.03em] text-charcoal text-balance"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/process#estimator" variant="secondary" size="md">
                Schedule estimator
              </ButtonLink>
              <ButtonLink to="/expertise" variant="secondary" size="md">
                <span>Explore expertise</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <StaggerGrid className="mt-12 grid divide-y divide-hairline border-y border-hairline lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {EXPERTISE_DOMAINS.map((domain) => (
              <div
                key={domain.code}
                data-stagger-item
                className="flex flex-col justify-between py-7 lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <div>
                  <span className="font-mono text-[13px] font-medium text-sky">{domain.code}</span>
                  <h4 className="mt-3 font-display text-xl font-medium tracking-[-0.02em] text-charcoal">
                    {domain.title}
                  </h4>
                  <p className="mt-2.5 text-base leading-relaxed text-graphite">{domain.summary}</p>
                </div>
                <ul className="mt-6 flex flex-col gap-2.5 border-t border-hairline pt-5">
                  {domain.disciplines.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-graphite">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-sky"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </StaggerGrid>

          <ClipReveal direction="up" scaleFrom={1.01} className="mt-14 border-y border-hairline">
            <div className="hidden grid-cols-12 border-b border-hairline py-4 font-mono text-[13px] font-medium text-muted md:grid">
              <div className="col-span-3">Dimension</div>
              <div className="col-span-4 px-4">Conventional practice</div>
              <div className="col-span-5 bg-surface/65 px-6 py-1 text-slate">
                Sakric engineering standard
              </div>
            </div>
            <div className="divide-y divide-hairline">
              {WHY_CHOOSE_COMPARISONS.map((row) => (
                <div
                  key={row.dimension}
                  className="grid gap-3 py-5 md:grid-cols-12 md:items-stretch md:gap-0 md:py-0"
                >
                  <div className="font-display font-medium text-charcoal md:col-span-3 md:flex md:items-center md:py-5 md:pr-4">
                    {row.dimension}
                  </div>
                  <div className="text-[15px] text-muted md:col-span-4 md:flex md:items-center md:px-4 md:py-5">
                    <span className="mr-2 font-mono text-[13px] md:hidden">Conventional:</span>
                    {row.conventionalApproach}
                  </div>
                  <div className="rounded-[var(--radius-xs)] bg-surface/65 px-4 py-3 text-[15px] font-medium text-charcoal md:col-span-5 md:flex md:items-center md:rounded-none md:px-6 md:py-5">
                    <span className="mr-2 font-mono text-[13px] text-sky md:hidden">Sakric:</span>
                    {row.sakricMethodology}
                  </div>
                </div>
              ))}
            </div>
          </ClipReveal>
        </Container>
      </Section>

      {/* Screen 13: Client Attribution Slots & Asymmetric Insights Broadsheet */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Heading as="h2" scale="eyebrow">
                Verified governance &amp; field insights
              </Heading>
              <Heading as="h3" scale="title" className="mt-3">
                Published notes on{' '}
                <span className="font-serif-editorial italic font-normal text-slate">
                  structural craft
                </span>{' '}
                and client attributions
              </Heading>
            </div>
            <ButtonLink to="/insights" variant="secondary" size="md">
              <span>All insights</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid items-stretch gap-10 border-t border-hairline pt-10 lg:grid-cols-12">
            {leadArticle && (
              <Link to={`/insights/${leadArticle.slug}`} className="group block lg:col-span-7">
                <PictureDevelops className="overflow-hidden rounded-[var(--radius-xs)] border border-hairline bg-stone/35">
                  <img
                    src="/assets/images/services/structural-craft.jpg"
                    width={1200}
                    height={900}
                    alt="Architectural junction of fair-faced concrete, recessed aluminum mullion glazing, and pale oak floor"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[var(--ease-architectural)] group-hover:scale-[1.03]"
                  />
                </PictureDevelops>
                <div className="mt-5 flex items-center justify-between gap-2 font-mono text-[13px] text-sky">
                  <span>{leadArticle.category}</span>
                  <span className="text-muted">{leadArticle.readTime}</span>
                </div>
                <h4 className="mt-2.5 font-display text-2xl font-medium leading-snug text-charcoal transition-colors group-hover:text-slate sm:text-3xl">
                  {leadArticle.title}
                </h4>
                <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-graphite">
                  {leadArticle.excerpt}
                </p>
              </Link>
            )}

            <div className="flex flex-col divide-y divide-hairline border-t border-hairline lg:col-span-5 lg:border-t-0">
              {secondaryArticles.map((article) => (
                <Link
                  key={article.slug}
                  to={`/insights/${article.slug}`}
                  className="group flex flex-1 flex-col justify-between py-6 first:pt-0 last:pb-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[13px] text-sky">
                      <span>{article.category}</span>
                      <span className="text-muted">{article.readTime}</span>
                    </div>
                    <h4 className="mt-3 font-display text-xl font-medium leading-snug text-charcoal transition-colors group-hover:text-slate">
                      {article.title}
                    </h4>
                    <p className="mt-2 text-base leading-relaxed text-graphite">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between font-mono text-[13px] text-muted">
                    <span>{article.statusLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <StaggerGrid className="mt-16 grid gap-10 border-t border-hairline pt-12 md:grid-cols-3">
            {TESTIMONIAL_SLOTS.map((slot) => (
              <div
                key={slot.code}
                data-stagger-item
                className="flex flex-col justify-between border-t-2 border-slate pt-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] text-sky">{slot.code}</span>
                    <span className="font-mono text-[13px] text-muted">
                      {slot.verificationTag}
                    </span>
                  </div>
                  <p className="mt-4 font-serif-editorial text-2xl italic leading-snug text-charcoal">
                    &ldquo;{slot.placeholderNote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-hairline pt-4">
                  <p className="text-base font-medium text-charcoal">{slot.commissionType}</p>
                  <p className="mt-0.5 font-mono text-[13px] text-muted">
                    Attribution pending client review
                  </p>
                </div>
              </div>
            ))}
          </StaggerGrid>
        </Container>
      </Section>

      {/* Contact CTA Band leading directly into Monumental Arctic Sky Footer */}
      <ContactCtaBand surface="offwhite" />
    </>
  );
}
