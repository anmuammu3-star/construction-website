import { useEffect, useRef } from 'react';
import type { DocumentaryStage } from '@/data/constructionStory';

export interface ImageSequenceCanvasProps {
  stage: DocumentaryStage;
  localProgress: number;
  globalProgress: number;
  className?: string;
}

/**
 * Full-bleed Arctic Blue HTML5 <canvas> image-sequence & schematic renderer
 * used on mobile and as a deterministic video-scrubbing fallback.
 */
export function ImageSequenceCanvas({
  stage,
  localProgress,
  globalProgress,
  className,
}: ImageSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = canvas.clientWidth || 390;
    const height = canvas.clientHeight || 620;

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const frameIndex = Math.min(
      stage.sequenceFrameCount,
      Math.max(1, Math.round(localProgress * (stage.sequenceFrameCount - 1)) + 1),
    );
    const frameKey = `${stage.sequenceBasePath}/frame-${String(frameIndex).padStart(4, '0')}.webp`;
    const cachedImg = frameCacheRef.current.get(frameKey);

    if (cachedImg && cachedImg.complete && cachedImg.naturalWidth > 0) {
      ctx.drawImage(cachedImg, 0, 0, width, height);
      ctx.restore();
      return;
    }

    if (!frameCacheRef.current.has(frameKey)) {
      const img = new Image();
      img.src = frameKey;
      frameCacheRef.current.set(frameKey, img);
    }

    // Arctic Blue sky-to-horizon daylight backdrop (#F8FAFC -> #DCEAF4 at Stage 07 dusk)
    ctx.fillStyle = stage.index >= 6 ? '#DCEAF4' : '#F8FAFC';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(38, 132, 184, 0.1)';
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = step; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = step; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const cx = width * 0.5;
    const baseY = height * 0.54;
    const houseW = Math.min(width * 0.68, 280);

    // Ground datum
    ctx.strokeStyle = '#174A70';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - houseW * 0.72, baseY);
    ctx.lineTo(cx + houseW * 0.72, baseY);
    ctx.stroke();

    if (stage.index >= 1) {
      ctx.fillStyle = '#DCEAF4';
      ctx.fillRect(cx - houseW * 0.5, baseY - 12, houseW, 12);
      ctx.strokeRect(cx - houseW * 0.5, baseY - 12, houseW, 12);
    }

    if (stage.index >= 2) {
      ctx.strokeStyle = '#2684B8';
      ctx.lineWidth = 1.5;
      for (let i = -2; i <= 2; i += 1) {
        const px = cx + (i * houseW) / 5;
        ctx.beginPath();
        ctx.moveTo(px, baseY - 12);
        ctx.lineTo(px, baseY - 26);
        ctx.stroke();
      }
    }

    if (stage.index >= 3) {
      ctx.strokeStyle = '#174A70';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - houseW * 0.45, baseY - 68, houseW * 0.9, 56);
      ctx.fillStyle = '#174A70';
      ctx.fillRect(cx - houseW * 0.48, baseY - 75, houseW * 0.98, 7);
      ctx.strokeStyle = '#2684B8';
      ctx.strokeRect(cx - houseW * 0.45, baseY - 126, houseW * 0.9, 51);
    }

    if (stage.index >= 4) {
      ctx.fillStyle = 'rgba(203, 225, 240, 0.78)';
      ctx.fillRect(cx + houseW * 0.04, baseY - 64, houseW * 0.36, 46);
      ctx.fillRect(cx + houseW * 0.06, baseY - 120, houseW * 0.34, 38);
      ctx.fillStyle = '#174A70';
      ctx.fillRect(cx - houseW * 0.48, baseY - 134, houseW * 1.0, 8);
    }

    if (stage.index >= 5) {
      ctx.fillStyle = '#967458';
      ctx.fillRect(cx - houseW * 0.16, baseY - 56, 20, 44);
    }

    if (stage.index >= 6) {
      ctx.fillStyle = '#637D6B';
      ctx.beginPath();
      ctx.arc(cx - houseW * 0.62, baseY - 28, 16, 0, Math.PI * 2);
      ctx.arc(cx + houseW * 0.64, baseY - 22, 13, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#DCEAF4';
    ctx.fillRect(0, height - 3, width, 3);
    ctx.fillStyle = '#2684B8';
    ctx.fillRect(0, height - 3, width * globalProgress, 3);

    ctx.restore();
  }, [stage, localProgress, globalProgress]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Architectural sequence frame for Stage ${stage.code}: ${stage.title}`}
      className={className}
    />
  );
}
