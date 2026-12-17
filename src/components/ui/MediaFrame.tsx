import { Film, Image as ImageIcon, Box } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Badge } from './Badge';
import { ArchitecturalDrawing, type BlueprintVariant } from './ArchitecturalDrawing';

export interface MediaFrameProps {
  kind: 'image' | 'video' | 'model';
  slotTitle: string;
  assetDirectory: string;
  specification: string;
  src?: string;
  srcSet?: string;
  sizes?: string;
  poster?: string;
  alt?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  aspectRatio?: '16/9' | '4/3' | '3/2' | '16/10' | '21/9';
  blueprintVariant?: BlueprintVariant;
  forceBlueprint?: boolean;
  compact?: boolean;
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<MediaFrameProps['aspectRatio']>, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '16/10': 'aspect-[16/10]',
  '21/9': 'aspect-[21/9]',
};

/**
 * Architectural media frame rendering verified image/video assets when supplied,
 * or a calm architectural elevation drawing until client photography arrives.
 */
export function MediaFrame({
  kind,
  slotTitle,
  assetDirectory,
  specification,
  src,
  srcSet,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  poster,
  alt,
  fetchPriority = 'auto',
  aspectRatio = '16/9',
  blueprintVariant = 'elevation',
  forceBlueprint = false,
  compact = false,
  className,
}: MediaFrameProps) {
  const Icon = kind === 'video' ? Film : kind === 'model' ? Box : ImageIcon;
  const showImage = Boolean(src && kind === 'image' && !forceBlueprint);

  return (
    <div
      className={cn(
        'group/frame relative overflow-hidden rounded-[var(--radius-xs)] border border-hairline bg-stone/35',
        ASPECT_CLASSES[aspectRatio],
        className,
      )}
    >
      {showImage ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={1600}
          height={1000}
          alt={alt ?? slotTitle}
          loading={fetchPriority === 'high' ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={fetchPriority}
          className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-architectural)] group-hover/frame:scale-[1.03]"
        />
      ) : src && kind === 'video' && !forceBlueprint ? (
        <video
          src={src}
          poster={poster}
          muted
          playsInline
          controls
          preload="metadata"
          aria-label={alt ?? slotTitle}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative h-full w-full bg-canvas">
          <ArchitecturalDrawing
            variant={blueprintVariant}
            className="absolute inset-0 opacity-85"
          />
          <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="slate" className="bg-elevated/90 backdrop-blur-xs">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Demo blueprint</span>
              </Badge>
              <span className="rounded-[var(--radius-xs)] border border-hairline bg-elevated/90 px-2 py-0.5 font-mono text-[10px] text-muted backdrop-blur-xs">
                {assetDirectory}
              </span>
            </div>

            {!compact ? (
              <div className="mt-auto rounded-[var(--radius-xs)] border border-hairline bg-elevated/92 p-3.5 backdrop-blur-xs">
                <p className="text-sm font-medium tracking-[-0.01em] text-charcoal">
                  {slotTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-graphite">
                  {specification}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
