import { useMemo, useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Divider } from '@/components/ui/Divider';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { cn } from '@/lib/utils/cn';

type StructuralSystem = 'concrete' | 'steel-hybrid' | 'timber-steel';
type SiteGrade = 'flat' | 'sloped';

const SYSTEM_LABELS: Record<StructuralSystem, string> = {
  concrete: 'Reinforced concrete frame',
  'steel-hybrid': 'Steel and concrete hybrid',
  'timber-steel': 'Timber and steel hybrid',
};

const SYSTEM_FACTORS: Record<StructuralSystem, { frameWeeks: number; finishWeeks: number }> = {
  concrete: { frameWeeks: 1.0, finishWeeks: 1.0 },
  'steel-hybrid': { frameWeeks: 0.82, finishWeeks: 0.96 },
  'timber-steel': { frameWeeks: 0.74, finishWeeks: 0.92 },
};

/**
 * Interactive Pre-Construction Scope & Schedule Estimator.
 * Generates indicative phase durations (demo planning model, subject to site engineering survey).
 */
export function ConstructionEstimator() {
  const [areaSqm, setAreaSqm] = useState<number>(320);
  const [storeys, setStoreys] = useState<1 | 2 | 3>(2);
  const [system, setSystem] = useState<StructuralSystem>('concrete');
  const [grade, setGrade] = useState<SiteGrade>('flat');

  const schedule = useMemo(() => {
    const areaFactor = areaSqm / 280;
    const storeyFactor = storeys === 1 ? 0.82 : storeys === 2 ? 1.0 : 1.24;
    const sys = SYSTEM_FACTORS[system];
    const excavationWeeks = Math.max(2, Math.round((grade === 'sloped' ? 5 : 3) * Math.sqrt(areaFactor)));
    const foundationWeeks = Math.max(3, Math.round((grade === 'sloped' ? 6 : 4) * Math.sqrt(areaFactor)));
    const structureWeeks = Math.max(4, Math.round(9 * areaFactor * storeyFactor * sys.frameWeeks));
    const envelopeWeeks = Math.max(4, Math.round(8 * areaFactor * storeyFactor));
    const finishingWeeks = Math.max(6, Math.round(11 * areaFactor * storeyFactor * sys.finishWeeks));

    const totalWeeks =
      excavationWeeks + foundationWeeks + structureWeeks + envelopeWeeks + finishingWeeks;

    return {
      totalWeeks,
      phases: [
        { label: 'Site preparation & excavation', weeks: excavationWeeks },
        { label: 'Foundation & reinforcement', weeks: foundationWeeks },
        { label: 'Columns, beams & concrete slabs', weeks: structureWeeks },
        { label: 'Brick walls, roof & windows', weeks: envelopeWeeks },
        { label: 'MEP, flooring & exterior finishing', weeks: finishingWeeks },
      ],
    };
  }, [areaSqm, storeys, system, grade]);

  const prefillParams = new URLSearchParams({
    scope: 'Architectural New Build',
    brief: `Indicative scope: ${areaSqm} m² across ${storeys} storey(s), ${SYSTEM_LABELS[system]}, ${grade === 'sloped' ? 'sloped / retaining terrain' : 'level site'} (estimated ${schedule.totalWeeks} weeks).`,
  });

  return (
    <Section id="estimator" surface="canvas" spacing="lg" bordered>
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-sky">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo planning estimator</span>
            </div>
            <Heading as="h2" scale="title" className="mt-3">
              Pre-construction schedule model
            </Heading>
            <Text variant="body" className="mt-3">
              Adjust floor area, structural system, and site topography to preview indicative phase
              durations before a formal geotechnical survey.
            </Text>

            <Card surface="offwhite" padding="md" className="mt-6 bg-elevated">
              <div className="flex flex-col gap-5">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="estimator-area" className="font-medium text-charcoal">
                      Gross floor area
                    </label>
                    <span className="font-mono text-sm font-medium tabular-nums text-slate">
                      {areaSqm} m²
                    </span>
                  </div>
                  <input
                    id="estimator-area"
                    type="range"
                    min={120}
                    max={800}
                    step={20}
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full cursor-pointer accent-[var(--color-sky)]"
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium text-charcoal">Storeys</span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {([1, 2, 3] as const).map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setStoreys(count)}
                        className={cn(
                          'min-h-[42px] rounded-[var(--radius-xs)] border font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer',
                          storeys === count
                            ? 'border-slate bg-slate text-white'
                            : 'border-hairline-strong bg-elevated text-charcoal hover:border-sky',
                        )}
                      >
                        {count} {count === 1 ? 'Storey' : 'Storeys'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="estimator-system" className="block text-sm font-medium text-charcoal">
                    Structural system
                  </label>
                  <select
                    id="estimator-system"
                    value={system}
                    onChange={(e) => setSystem(e.target.value as StructuralSystem)}
                    className="mt-2 min-h-[44px] w-full rounded-[var(--radius-xs)] border border-hairline-strong bg-elevated px-3 text-sm text-charcoal"
                  >
                    <option value="concrete">Reinforced concrete frame</option>
                    <option value="steel-hybrid">Steel &amp; concrete hybrid</option>
                    <option value="timber-steel">Timber &amp; steel hybrid</option>
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-medium text-charcoal">Site topography</span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'flat', label: 'Level plot' },
                        { id: 'sloped', label: 'Sloped / retaining' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGrade(opt.id)}
                        className={cn(
                          'min-h-[42px] rounded-[var(--radius-xs)] border px-3 text-xs font-medium transition-colors cursor-pointer',
                          grade === opt.id
                            ? 'border-slate bg-slate text-white'
                            : 'border-hairline-strong bg-elevated text-charcoal hover:border-sky',
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card surface="canvas" padding="lg">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-sky">Indicative duration</p>
                  <p className="mt-1 text-4xl font-medium tracking-tight tabular-nums text-charcoal">
                    {schedule.totalWeeks} weeks
                  </p>
                </div>
                <p className="font-mono text-xs text-muted">
                  Demo baseline · Subject to soil &amp; permit verification
                </p>
              </div>

              <Divider className="my-6" />

              {/* Unified Phasing Bar */}
              <div className="mb-6 flex h-3 w-full overflow-hidden rounded-[var(--radius-xs)] border border-hairline bg-surface">
                {schedule.phases.map((phase, idx) => {
                  const pct = (phase.weeks / schedule.totalWeeks) * 100;
                  const shades = [
                    'bg-slate/45',
                    'bg-slate/70',
                    'bg-slate',
                    'bg-sky',
                    'bg-cta',
                  ] as const;
                  return (
                    <div
                      key={phase.label}
                      title={`${phase.label}: ${phase.weeks} weeks`}
                      className={cn(
                        'h-full border-r border-canvas/40 last:border-r-0 transition-[width] duration-300',
                        shades[idx % shades.length],
                      )}
                      style={{ width: `${pct.toFixed(1)}%` }}
                    />
                  );
                })}
              </div>

              <div className="flex flex-col gap-5">
                {schedule.phases.map((phase) => {
                  const pct = Math.round((phase.weeks / schedule.totalWeeks) * 100);
                  return (
                    <div key={phase.label}>
                      <div className="flex items-center justify-between gap-4 text-sm">
                        <span className="font-medium text-charcoal">{phase.label}</span>
                        <span className="font-mono text-xs tabular-nums text-slate">
                          {phase.weeks} wks ({pct}%)
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-[var(--radius-xs)] bg-surface">
                        <div
                          className="h-full bg-sky transition-[width] duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-muted">
                  Attach these parameters directly to your architectural inquiry.
                </p>
                <ButtonLink to={`/contact?${prefillParams.toString()}`} variant="cta" size="md">
                  <span>Attach scope to brief</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
