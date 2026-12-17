import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_CONFIG } from '@/config/brand';

interface RouteMetaEntry {
  title: string;
  description: string;
}

const ROUTE_META_MAP: Record<string, RouteMetaEntry> = {
  '/': {
    title: `${BRAND_CONFIG.name} — Architectural Engineering & Building`,
    description:
      'Sakric Construction — Architectural engineering, structural execution, and residential building since 2013 (demo identity, subject to client verification).',
  },
  '/about': {
    title: `About Us | ${BRAND_CONFIG.name}`,
    description:
      'Practice heritage since 2013 (demo), engineering accountability, and client verification overview.',
  },
  '/services': {
    title: `Services | ${BRAND_CONFIG.name}`,
    description:
      'Architectural new builds, structural concrete works, adaptive reuse, and BIM pre-construction.',
  },
  '/projects': {
    title: `Projects Portfolio | ${BRAND_CONFIG.name}`,
    description:
      'Verified architectural commissions and demo structural blueprints by Sakric Construction.',
  },
  '/expertise': {
    title: `Technical Expertise | ${BRAND_CONFIG.name}`,
    description:
      'Substructure geotechnical engineering, cast concrete, structural steel, thermal envelope, and MEP integration.',
  },
  '/process': {
    title: `From Ground to Greatness — Construction Process | ${BRAND_CONFIG.name}`,
    description:
      'Interactive 7-stage scroll-driven construction documentary from empty land to completed residence.',
  },
  '/quality-safety': {
    title: `Quality & Safety | ${BRAND_CONFIG.name}`,
    description:
      'Stage-gated pre-pour structural inspections, site HSE governance, and envelope testing.',
  },
  '/team': {
    title: `Leadership Team | ${BRAND_CONFIG.name}`,
    description: 'Engineering, site operations, and pre-construction leadership architecture.',
  },
  '/careers': {
    title: `Careers | ${BRAND_CONFIG.name}`,
    description: 'Engineering, BIM coordination, and quantity surveying career opportunities.',
  },
  '/insights': {
    title: `Insights & Technical Articles | ${BRAND_CONFIG.name}`,
    description: 'Field briefs on exposed concrete tolerances, drainage, and BIM erection.',
  },
  '/contact': {
    title: `Contact & Project Brief | ${BRAND_CONFIG.name}`,
    description: 'Submit a construction inquiry or project brief to Sakric Construction.',
  },
  '/privacy': {
    title: `Privacy Policy | ${BRAND_CONFIG.name}`,
    description: 'Privacy and data governance policy for Sakric Construction.',
  },
  '/terms': {
    title: `Terms of Use | ${BRAND_CONFIG.name}`,
    description: 'Terms governing use of the Sakric Construction web platform.',
  },
  '/admin/login': {
    title: `CMS Admin Sign In | ${BRAND_CONFIG.name}`,
    description: 'Protected Supabase CMS administrator login.',
  },
};

/**
 * Synchronizes document.title and meta description/og:title on every route change.
 */
export function RouteMetaSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const matched =
      ROUTE_META_MAP[pathname] ??
      (pathname.startsWith('/services/')
        ? ROUTE_META_MAP['/services']
        : pathname.startsWith('/projects/')
          ? ROUTE_META_MAP['/projects']
          : pathname.startsWith('/insights/')
            ? ROUTE_META_MAP['/insights']
            : pathname.startsWith('/admin')
              ? {
                  title: `CMS Admin Console | ${BRAND_CONFIG.name}`,
                  description: 'Sakric Construction Supabase Content Management Dashboard.',
                }
              : ROUTE_META_MAP['/']);

    document.title = matched.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', matched.description);
    }

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', matched.title);
    }

    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', matched.description);
    }
  }, [pathname]);

  return null;
}
