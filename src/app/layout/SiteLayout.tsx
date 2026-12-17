import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { PageTransition } from '@/components/motion/PageTransition';
import { FloatingUtilities } from '@/components/motion/FloatingUtilities';

export interface SiteLayoutProps {
  children: ReactNode;
}

/**
 * Shared light-mode architectural editorial layout shell with skip-link landmark,
 * smooth route transitions, and floating utilities (Back-to-top + WhatsApp desk).
 */
export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-charcoal">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <FloatingUtilities />
    </div>
  );
}
