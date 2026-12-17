import { useEffect, useRef, useState } from 'react';
import type { BlueprintVariant } from '@/components/ui/ArchitecturalDrawing';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';

interface GallerySheet {
  readonly id: string;
  readonly label: string;
  readonly variant: BlueprintVariant;
  readonly note: string;
}

const GALLERY_SHEETS: readonly GallerySheet[] = [
  {
    id: 'primary',
    label: '01 · Primary Elevation',
    variant: 'elevation',
    note: 'Principal facade proportions, daylight glazing alignment, and landscape relationship.',
  },
  {
    id: 'section',
    label: '02 · Structural Section',
    variant: 'section',
    note: 'Footing depth, column continuity, and cantilevered floor plate cut.',
  },
  {
    id: 'grid',
    label: '03 · Structural Grid',
    variant: 'structural-grid',
    note: 'Primary axis column layout and slab-edge load distribution.',
  },
  {
    id: 'site',
    label: '04 · Site Context',
    variant: 'site-plan',
    note: 'Topographic contour integration, solar orientation, and courtyard layout.',
  },
] as const;

export interface ProjectGalleryProps {
  projectCode: string;
  projectTitle: string;
  imageSrc?: string;
  initialVariant: BlueprintVariant;
}

/**
 * Interactive architectural project gallery with GSAP clip-path + scale transitions
 * when switching between architectural studio visual and structural blueprint sheets.
 */
export function ProjectGallery({
  projectCode,
  projectTitle,
  imageSrc,
  initialVariant,
}: ProjectGalleryProps) {
  const [activeSheetId, setActiveSheetId] = useState<string>('primary');
  const frameRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeSheet =
    GALLERY_SHEETS.find((s) => s.id === activeSheetId) ?? GALLERY_SHEETS[0];
  const resolvedVariant = activeSheet.id === 'primary' ? initialVariant : activeSheet.variant;
  const resolvedSrc = activeSheet.id === 'primary' ? imageSrc : undefined;

  useEffect(() => {
    if (prefersReducedMotion || !frameRef.current) return;

    ensureGsapRegistered();
    gsap.fromTo(
      frameRef.current,
      { clipPath: 'inset(0% 0% 10% 0%)', scale: 1.03, opacity: 0.7 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        opacity: 1,
        duration: 0.45,
        ease: 'power3.out',
        clearProps: 'clipPath,transform,opacity',
      },
    );
  }, [activeSheetId, prefersReducedMotion]);

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-[var(--radius-xs)]">
        <div ref={frameRef}>
          <MediaFrame
            kind="image"
            aspectRatio="16/9"
            src={resolvedSrc}
            blueprintVariant={resolvedVariant}
            slotTitle={`${projectTitle} — ${activeSheet.label}`}
            assetDirectory={`/public/assets/images/${projectCode.toLowerCase()}/`}
            specification={activeSheet.note}
          />
        </div>
      </div>

      <div role="tablist" aria-label="Project architectural sheets" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {GALLERY_SHEETS.map((sheet) => {
          const isSelected = sheet.id === activeSheet.id;
          return (
            <button
              key={sheet.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSheetId(sheet.id)}
              className={cn(
                'min-h-[44px] rounded-[var(--radius-xs)] border px-3 py-2 text-left font-mono text-[11px] transition-colors cursor-pointer',
                isSelected
                  ? 'border-slate bg-slate-tint font-medium text-slate'
                  : 'border-hairline bg-canvas text-graphite hover:border-hairline-strong hover:text-charcoal',
              )}
            >
              {sheet.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
