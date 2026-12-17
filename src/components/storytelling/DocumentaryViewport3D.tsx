import { Component, Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraRig } from '@/components/three/CameraRig';
import { GlbResidenceBridge } from '@/components/three/GlbResidenceBridge';
import type { ArchitecturalHotspot } from '@/data/constructionStory';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class DocumentaryWebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface DocumentaryViewport3DProps {
  progressRef: RefObject<number>;
  focusedHotspot?: ArchitecturalHotspot | null;
  forceBlueprint?: boolean;
  reducedMotion?: boolean;
  onBindInvalidate?: (invalidateFn: () => void) => void;
  onSceneReady?: () => void;
}

/**
 * Full-screen WebGL viewport driven directly by progressRef for 60/120fps scrolling
 * with zero React reconciliations, off-screen IntersectionObserver pause, and DPR cap.
 */
export function DocumentaryViewport3D({
  progressRef,
  focusedHotspot = null,
  forceBlueprint = false,
  reducedMotion = false,
  onBindInvalidate,
  onSceneReady,
}: DocumentaryViewport3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState<boolean>(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallback = (
    <div className="bg-drafting-grid flex h-full w-full flex-col items-center justify-center bg-canvas p-8 text-center">
      <p className="font-mono text-xs font-medium tracking-[0.06em] text-slate">
        WebGL fallback active
      </p>
      <p className="mt-2 max-w-sm text-sm text-graphite">
        Interactive 3D rendering is unavailable in this browser context. Stage progression and
        architectural sequence diagrams remain active.
      </p>
    </div>
  );

  return (
    <div ref={hostRef} className="h-full w-full">
      <DocumentaryWebGLErrorBoundary fallback={fallback}>
        <Canvas
          shadows
          frameloop={inView ? 'demand' : 'never'}
          dpr={[1, 1.75]}
          camera={{ position: [10.6, 6.4, 10.8], fov: 38, near: 0.1, far: 120 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={() => {
            onSceneReady?.();
          }}
        >
          <CameraRig
            progressRef={progressRef}
            focusedHotspot={focusedHotspot}
            onBindInvalidate={onBindInvalidate}
            reducedMotion={reducedMotion}
          />
          <Suspense fallback={null}>
            <GlbResidenceBridge progressRef={progressRef} forceBlueprint={forceBlueprint} />
          </Suspense>
        </Canvas>
      </DocumentaryWebGLErrorBoundary>
    </div>
  );
}
