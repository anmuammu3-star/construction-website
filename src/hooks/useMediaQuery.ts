import { useEffect, useState } from 'react';
import { MEDIA_QUERIES, type BreakpointKey } from '@/config/breakpoints';

/**
 * Evaluates a CSS media query or design-system breakpoint key reactively.
 */
export function useMediaQuery(queryOrBreakpoint: BreakpointKey | string): boolean {
  const query =
    queryOrBreakpoint in MEDIA_QUERIES
      ? MEDIA_QUERIES[queryOrBreakpoint as BreakpointKey]
      : queryOrBreakpoint;

  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const media = window.matchMedia(query);
    setMatches(media.matches);

    const onChange = (event: MediaQueryListEvent): void => {
      setMatches(event.matches);
    };

    media.addEventListener('change', onChange);
    return () => {
      media.removeEventListener('change', onChange);
    };
  }, [query]);

  return matches;
}
