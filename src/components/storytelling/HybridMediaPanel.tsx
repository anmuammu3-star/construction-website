import { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';
import { Badge } from '@/components/ui';
import type { DocumentaryStage } from '@/data/constructionStory';
import { ImageSequenceCanvas } from './ImageSequenceCanvas';

export interface HybridMediaPanelProps {
  stage: DocumentaryStage;
  localProgress: number;
  globalProgress: number;
  preferSequenceFallback?: boolean;
}

/**
 * Hybrid HTML5 Video (WebM + H.264 MP4) + Canvas Image Sequence panel synchronized to scroll progress.
 * Automatically scrubs HTML5 video `currentTime` when licensed site footage is present,
 * and falls back cleanly to ImageSequenceCanvas on mobile or when footage is awaiting upload.
 */
export function HybridMediaPanel({
  stage,
  localProgress,
  globalProgress,
  preferSequenceFallback = false,
}: HybridMediaPanelProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoAvailable, setVideoAvailable] = useState<boolean>(false);

  const webmPath = stage.videoPath.replace(/\.mp4$/i, '.webm');

  useEffect(() => {
    setVideoAvailable(false);
  }, [stage.videoPath]);

  useEffect(() => {
    if (preferSequenceFallback || !videoAvailable || !videoRef.current) return;
    const video = videoRef.current;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;

    const targetTime = Math.min(video.duration - 0.01, Math.max(0, localProgress * video.duration));
    if (Math.abs(video.currentTime - targetTime) > 0.04) {
      video.currentTime = targetTime;
    }
  }, [localProgress, preferSequenceFallback, videoAvailable]);

  return (
    <div className="overflow-hidden rounded-[var(--radius-sm)] border border-hairline bg-surface">
      <div className="flex items-center justify-between border-b border-hairline bg-canvas px-3.5 py-2">
        <Badge variant="slate">
          <Film className="h-3 w-3" aria-hidden="true" />
          <span>
            {videoAvailable && !preferSequenceFallback
              ? 'SYNCED FIELD FOOTAGE'
              : 'CANVAS SEQUENCE · VIDEO SLOT'}
          </span>
        </Badge>
        <span className="font-mono text-[10px] text-muted">
          STAGE {stage.code} · {Math.round(localProgress * 100)}%
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full bg-surface">
        {!preferSequenceFallback && (
          <video
            key={stage.videoPath}
            ref={videoRef}
            muted
            playsInline
            preload="metadata"
            onLoadedMetadata={() => setVideoAvailable(true)}
            onError={() => setVideoAvailable(false)}
            aria-label={`Site construction footage for ${stage.title}`}
            className={
              videoAvailable
                ? 'absolute inset-0 h-full w-full object-cover'
                : 'pointer-events-none absolute inset-0 h-full w-full opacity-0'
            }
          >
            <source src={webmPath} type="video/webm" />
            <source src={stage.videoPath} type="video/mp4" />
          </video>
        )}

        {(!videoAvailable || preferSequenceFallback) && (
          <ImageSequenceCanvas
            stage={stage}
            localProgress={localProgress}
            globalProgress={globalProgress}
            className="block h-full w-full"
          />
        )}

        {(!videoAvailable || preferSequenceFallback) && (
          <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between rounded-[var(--radius-xs)] border border-hairline bg-canvas/90 px-2.5 py-1 font-mono text-[10px] text-muted backdrop-blur-xs">
            <span>SLOT: {stage.videoPath}</span>
            <span>FALLBACK: CANVAS SEQUENCE</span>
          </div>
        )}
      </div>
    </div>
  );
}
