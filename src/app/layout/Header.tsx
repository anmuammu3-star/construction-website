import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '@/config/navigation';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { ScrollProgressLine } from '@/components/motion/ScrollProgressLine';
import { Magnetic } from '@/components/motion/Magnetic';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';

/**
 * Architectural top navigation bar with GSAP hover underline micro-motion,
 * animated dropdown panels, magnetic CTA, and accessible mobile/tablet drawer.
 */
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const dropdownPanelRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!openDropdown || !dropdownPanelRef.current || prefersReducedMotion) return;

    ensureGsapRegistered();
    gsap.fromTo(
      dropdownPanelRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out', clearProps: 'transform,opacity' },
    );
  }, [openDropdown, prefersReducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };

    const onClickOutside = (event: MouseEvent): void => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isHomeHero = location.pathname === '/' && !scrolled && !mobileOpen;

  return (
    <header
      ref={headerRef}
      className={cn(
        'z-50 transition-[background-color,border-color,box-shadow] duration-[var(--duration-base)]',
        location.pathname === '/' ? 'fixed inset-x-0 top-0' : 'sticky top-0',
        isHomeHero
          ? 'border-b border-transparent bg-transparent'
          : 'border-b border-hairline bg-canvas/95 backdrop-blur-md shadow-[var(--shadow-subtle)]',
      )}
    >
      <Container className="flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          to="/"
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-3 text-charcoal no-underline"
        >
          <span
            aria-hidden="true"
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-[var(--radius-xs)] transition-[transform,border-color,background-color] duration-[var(--duration-base)] ease-[var(--ease-architectural)]',
              isHomeHero
                ? 'bg-transparent'
                : 'border border-hairline-strong bg-elevated group-hover:border-slate',
            )}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
              <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" stroke="#174A70" strokeWidth="1.7" />
              <path d="M8.5 16V9H16" stroke="#2684B8" strokeWidth="1.8" />
              <rect x="13" y="13" width="3" height="3" fill="#F29D38" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-[-0.02em] text-charcoal transition-colors group-hover:text-slate">
              sakric<span className="font-normal text-sky">.</span>
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'group relative inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium whitespace-nowrap transition-colors',
                      isActive ? 'text-slate' : 'text-graphite hover:text-charcoal',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-3.5 bottom-2 h-[1.5px] origin-left bg-sky transition-transform duration-300 ease-[var(--ease-architectural)]',
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown((prev) => (prev === item.label ? null : item.label))}
                  className={cn(
                    'group relative inline-flex min-h-[44px] items-center gap-1.5 px-3.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer',
                    isOpen ? 'text-slate' : 'text-graphite hover:text-charcoal',
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted transition-transform duration-[var(--duration-fast)]',
                      isOpen && 'rotate-180 text-slate',
                    )}
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-3.5 bottom-2 h-[1.5px] origin-left bg-sky transition-transform duration-300 ease-[var(--ease-architectural)]',
                      isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </button>

                {isOpen && item.children && (
                  <div ref={dropdownPanelRef} className="absolute left-0 top-full w-80 pt-2">
                    <div className="rounded-[var(--radius-xs)] border border-hairline bg-elevated p-2 shadow-[var(--shadow-card)]">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          end={child.to === '/services'}
                          className={({ isActive }) =>
                            cn(
                              'block rounded-[var(--radius-xs)] px-3.5 py-2.5 transition-colors',
                              isActive ? 'bg-slate-tint' : 'hover:bg-canvas',
                            )
                          }
                        >
                          <span className="block text-sm font-medium text-charcoal">
                            {child.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-muted">
                            {child.description}
                          </span>
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Magnetic strength={0.18}>
            <ButtonLink to="/contact" variant="cta" size="md" className="rounded-full px-6">
              Start brief
            </ButtonLink>
          </Magnetic>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-xs)] border border-hairline bg-canvas text-charcoal transition-colors hover:border-slate hover:text-slate lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <ScrollProgressLine />

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="max-h-[calc(100svh-var(--header-height))] overflow-y-auto overscroll-contain border-t border-hairline bg-canvas lg:hidden"
        >
          <Container className="flex flex-col gap-5 py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-hairline pb-4 last:border-b-0 last:pb-0"
                >
                  {item.children ? (
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate">
                        {item.code} · {item.label}
                      </p>
                      <div className="mt-2 grid gap-1 sm:grid-cols-2">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            end={child.to === '/services'}
                            className={({ isActive }) =>
                              cn(
                                'flex min-h-[44px] items-center rounded-[var(--radius-xs)] px-3 text-sm font-medium transition-colors',
                                isActive
                                  ? 'bg-slate-tint text-slate'
                                  : 'text-charcoal hover:bg-surface',
                              )
                            }
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-[44px] items-center justify-between rounded-[var(--radius-xs)] px-3 text-sm font-medium transition-colors',
                          isActive ? 'bg-slate-tint text-slate' : 'text-charcoal hover:bg-surface',
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-muted">{item.code}</span>
                    </NavLink>
                  )}
                </div>
              ))}
            </nav>

            <div className="border-t border-hairline pt-4">
              <ButtonLink to="/contact" variant="primary" className="w-full">
                Start a Project Brief
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
