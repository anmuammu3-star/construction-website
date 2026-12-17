import { useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';

export interface WordHighlightProps {
  segments: readonly { readonly text: string; readonly accent?: boolean }[];
  className?: string;
}

/**
 * Scroll-scrubbed statement typography moment (`word-highlight`):
 * Words transition bidirectionally from muted architectural graphite to full charcoal ink
 * (and Arctic Sky / serif italic on accent phrases) synchronized with viewport scroll progress.
 */
export function WordHighlight({ segments, className }: WordHighlightProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const flatWords = useMemo(() => {
    const items: { word: string; accent: boolean; key: string }[] = [];
    segments.forEach((seg, segIdx) => {
      seg.text
        .trim()
        .split(/\s+/)
        .forEach((word, wordIdx) => {
          items.push({
            word,
            accent: Boolean(seg.accent),
            key: `${segIdx}-${wordIdx}-${word}`,
          });
        });
    });
    return items;
  }, [segments]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const nodes = wordRefs.current.filter((n): n is HTMLSpanElement => Boolean(n));
    if (prefersReducedMotion) {
      nodes.forEach((node) => {
        node.style.opacity = '1';
      });
      return;
    }

    ensureGsapRegistered();

    const applyProgress = (progress: number): void => {
      const clamped = Math.min(1, Math.max(0, progress));
      const litCount = Math.round(clamped * nodes.length);
      for (let i = 0; i < nodes.length; i += 1) {
        nodes[i].style.opacity = i < litCount ? '1' : '0.24';
      }
    };

    applyProgress(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        end: 'bottom 46%',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, [flatWords.length, prefersReducedMotion]);

  return (
    <p
      ref={containerRef}
      aria-label={segments.map((s) => s.text).join(' ')}
      className={cn(
        'font-display text-[clamp(1.75rem,3.6vw,3.35rem)] font-medium leading-[1.16] tracking-[-0.03em] text-charcoal text-balance',
        className,
      )}
    >
      {flatWords.map((item, idx) => (
        <span
          key={item.key}
          ref={(el) => {
            wordRefs.current[idx] = el;
          }}
          aria-hidden="true"
          style={{ opacity: prefersReducedMotion ? 1 : 0.24 }}
          className={cn(
            'inline-block transition-opacity duration-150 will-change-[opacity]',
            item.accent && 'font-serif-editorial italic font-normal text-slate',
          )}
        >
          {item.word}
          {idx < flatWords.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </p>
  );
}
