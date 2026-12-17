import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, MessageCircle, X } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations/gsap';
import { fetchSiteSettings } from '@/features/cms/cmsService';
import { useLenis } from '@/hooks/useLenis';
import { Magnetic } from './Magnetic';
import { cn } from '@/lib/utils/cn';

const RING_RADIUS = 18;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Architectural floating utilities:
 * 1. Scroll-reversible Back-to-Top button with live circular SVG scroll progress.
 * 2. Interactive WhatsApp channel drawer (honestly awaiting verified client number).
 */
export function FloatingUtilities() {
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [whatsappOpen, setWhatsappOpen] = useState<boolean>(false);
  const [whatsappDigits, setWhatsappDigits] = useState<string | null>(null);

  const backTopRef = useRef<HTMLButtonElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetchSiteSettings()
      .then((settings) => {
        if (!active || !settings?.whatsapp_number) return;
        const cleanDigits = settings.whatsapp_number.replace(/[^\d]/g, '');
        if (cleanDigits.length >= 7) {
          setWhatsappDigits(cleanDigits);
        }
      })
      .catch(() => {
        // Silent fallback to unconfigured state
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    ensureGsapRegistered();

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const passed = self.scroll() > 360;
        setShowBackToTop(passed);
        if (ringRef.current) {
          const offset = RING_CIRCUMFERENCE * (1 - self.progress);
          ringRef.current.style.strokeDashoffset = String(offset);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    if (!backTopRef.current || prefersReducedMotion) return;

    ensureGsapRegistered();
    gsap.to(backTopRef.current, {
      opacity: showBackToTop ? 1 : 0,
      y: showBackToTop ? 0 : 14,
      scale: showBackToTop ? 1 : 0.9,
      duration: 0.3,
      ease: 'power3.out',
      pointerEvents: showBackToTop ? 'auto' : 'none',
    });
  }, [showBackToTop, prefersReducedMotion]);

  useEffect(() => {
    if (!whatsappOpen || !panelRef.current || prefersReducedMotion) return;

    ensureGsapRegistered();
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 12, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' },
    );
  }, [whatsappOpen, prefersReducedMotion]);

  const handleBackToTop = (): void => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {whatsappOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="WhatsApp consultation channel"
          className="pointer-events-auto w-72 overscroll-contain rounded-[var(--radius-sm)] border border-hairline bg-elevated p-4 shadow-[var(--shadow-card)] sm:w-80"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate">
                DIRECT CHANNEL · DEMO SLOT
              </p>
              <p className="mt-1 text-sm font-semibold text-charcoal">
                Sakric WhatsApp Desk
              </p>
            </div>
            <button
              type="button"
              onClick={() => setWhatsappOpen(false)}
              aria-label="Close WhatsApp consultation panel"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-xs)] text-muted transition-colors hover:bg-surface hover:text-charcoal cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-graphite">
            {whatsappDigits
              ? 'Connect directly with the Sakric Construction desk via verified WhatsApp Business.'
              : 'Official WhatsApp Business line is awaiting verified client phone credentials. Use our project inquiry form to submit architectural briefs directly.'}
          </p>
          <div className="mt-3.5 border-t border-hairline pt-3">
            {whatsappDigits ? (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[var(--radius-xs)] bg-slate px-3 text-xs font-medium text-white transition-colors hover:bg-slate-hover"
              >
                <span>Open WhatsApp Chat</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                to="/contact"
                onClick={() => setWhatsappOpen(false)}
                className="inline-flex min-h-[40px] w-full items-center justify-center rounded-[var(--radius-xs)] bg-slate px-3 text-xs font-medium text-white transition-colors hover:bg-slate-hover"
              >
                Open Project Inquiry Form
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        <Magnetic strength={0.22}>
          <button
            ref={backTopRef}
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            style={
              prefersReducedMotion
                ? {
                    opacity: showBackToTop ? 1 : 0,
                    pointerEvents: showBackToTop ? 'auto' : 'none',
                  }
                : { opacity: 0, pointerEvents: 'none' }
            }
            className="pointer-events-auto relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-canvas text-charcoal shadow-[var(--shadow-card)] transition-colors hover:border-slate hover:text-slate cursor-pointer"
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 -rotate-90"
              width="44"
              height="44"
              viewBox="0 0 44 44"
            >
              <circle
                cx="22"
                cy="22"
                r={RING_RADIUS}
                fill="none"
                stroke="#DCEAF4"
                strokeWidth="2"
              />
              <circle
                ref={ringRef}
                cx="22"
                cy="22"
                r={RING_RADIUS}
                fill="none"
                stroke="#2684B8"
                strokeWidth="2"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="relative h-4 w-4" aria-hidden="true" />
          </button>
        </Magnetic>

        <Magnetic strength={0.24}>
          <button
            type="button"
            aria-expanded={whatsappOpen}
            aria-label={whatsappOpen ? 'Close WhatsApp quick brief' : 'Open WhatsApp quick brief'}
            onClick={() => setWhatsappOpen((prev) => !prev)}
            className={cn(
              'pointer-events-auto inline-flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-semibold shadow-[var(--shadow-card)] transition-colors cursor-pointer',
              whatsappOpen
                ? 'border-slate bg-slate text-white'
                : 'border-cta bg-cta text-cta-ink hover:bg-cta-hover',
            )}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>
        </Magnetic>
      </div>
    </div>
  );
}
