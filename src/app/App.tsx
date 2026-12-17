import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { CinematicPreloader } from '@/components/motion/CinematicPreloader';
import { ArchitecturalCursor } from '@/components/motion/ArchitecturalCursor';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { useLenis } from '@/hooks/useLenis';
import { RouteMetaSync } from './RouteMetaSync';
import { AppRoutes } from './routes';

function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { immediate: true });
        } else {
          target.scrollIntoView({ behavior: 'auto' });
        }
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname, hash, lenis]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SmoothScrollProvider>
          <CinematicPreloader />
          <ArchitecturalCursor />
          <RouteMetaSync />
          <ScrollToTopOnNavigate />
          <AppRoutes />
        </SmoothScrollProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
