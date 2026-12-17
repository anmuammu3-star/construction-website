import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { FOOTER_COLUMNS } from '@/config/navigation';
import { Container } from '@/components/ui/Container';
import { Divider } from '@/components/ui/Divider';
import { Text } from '@/components/ui/Text';

/**
 * Monumental Arctic-sky closing footer with oversized architectural wordmark band,
 * structured navigation columns, and concise client verification & visual credit line.
 */
export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      <Container className="pt-[var(--section-space-md)] pb-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-3 font-display text-base font-semibold tracking-[0.06em] text-charcoal"
              >
                <span>{BRAND_CONFIG.name}</span>
              </Link>
              <Text variant="lead" className="mt-4 max-w-md text-lg text-slate">
                {BRAND_CONFIG.tagline}
              </Text>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-graphite">
                Since {BRAND_CONFIG.establishedYear} (demo identity, subject to client
                verification). Architectural studio visualizations serve as stand-in imagery while
                final built-work photography is curated.
              </p>
            </div>

            <div>
              <Link
                to="/contact"
                className="group inline-flex min-h-[40px] items-center gap-2 border-b border-slate pb-1 font-display text-sm font-medium text-slate transition-colors hover:border-sky hover:text-sky"
              >
                <span>Discuss an upcoming residential or structural commission</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[13px] font-medium text-sky">{column.title}</h2>
                <ul className="mt-4 flex flex-col gap-1">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="inline-flex min-h-[38px] items-center text-[15px] text-graphite transition-colors hover:text-charcoal"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="mt-14 overflow-hidden select-none">
          <p className="font-display text-[clamp(3.25rem,12vw,9.5rem)] font-medium leading-[0.86] tracking-[-0.045em] text-slate/14">
            SAKRIC
          </p>
        </div>

        <Divider className="my-6 border-hairline-strong/60" />

        <div className="flex flex-col justify-between gap-4 text-[13px] text-muted sm:flex-row sm:items-center md:pr-56">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. Experience since{' '}
            {BRAND_CONFIG.establishedYear} (demo content).
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-slate">
              Privacy policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-slate">
              Terms of use
            </Link>
            <span className="font-mono text-[13px] text-slate">
              Studio architectural stand-in renders
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
