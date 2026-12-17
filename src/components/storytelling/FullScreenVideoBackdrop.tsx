import { useEffect, useRef, useState } from 'react';
import type { DocumentaryStage } from '@/data/constructionStory';

export interface FullScreenVideoBackdropProps {
  stage: DocumentaryStage;
  localProgress: number;
  disabled?: boolean;
  onAvailabilityChange?: (available: boolean) => void;
}

/**
 * Full-bleed scroll-controlled HTML5 video layer (WebM + H.264 MP4).
 * Stays completely transparent when client site footage has not been uploaded yet,
 * allowing the full-screen 3D architectural stage to take 100% focus without boxed panels.
 */
export function FullScreenVideoBackdrop({
  stage,
  localProgress,
  disabled = false,
  onAvailabilityChange,
}: FullScreenVideoBackdropProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [available, setAvailable] = useState<boolean>(false);
  const webmPath = stage.videoPath.replace(/\.mp4$/i, '.webm');

  useEffect(() => {
    setAvailable(false);
    onAvailabilityChange?.(false);
  }, [stage.videoPath, onAvailabilityChange]);

  useEffect(() => {
    if (disabled || !available || !videoRef.current) return;
    const video = videoRef.current;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;

    const targetTime = Math.min(video.duration - 0.01, Math.max(0, localProgress * video.duration));
    if (Math.abs(video.currentTime - targetTime) > 0.04) {
      video.currentTime = targetTime;
    }
  }, [localProgress, disabled, available]);

  if (disabled) return null;

  return (
    <video
      key={stage.videoPath}
      ref={videoRef}
      muted
      playsInline
      preload="metadata"
      onLoadedMetadata={() => {
        setAvailable(true);
        onAvailabilityChange?.(true);
      }}
      onError={() => {
        setAvailable(false);
        onAvailabilityChange?.(false);
      }}
      aria-hidden="true"
      className={
        available
          ? 'pointer-events-none absolute inset-0 z-10 h-full w-full object-cover opacity-90 transition-opacity duration-500'
          : 'pointer-events-none absolute inset-0 h-full w-full opacity-0'
      }
    >
      <source src={webmPath} type="video/webm" />
      <source src={stage.videoPath} type="video/mp4" />
    </video>
  );
}
