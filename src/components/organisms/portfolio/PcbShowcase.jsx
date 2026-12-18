import { lazy, Suspense, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { ErrorBoundary } from '../../atoms/ErrorBoundary';
import { PcbSkeleton } from '../../atoms/PcbSkeleton';

const PcbViewer3D = lazy(() => import('./PcbViewer3D'));

const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

export function PcbShowcase({ className }) {
  const ref = useRef(null);
  const [coarse] = useState(isCoarsePointer);
  const near = useInView(ref, { once: true, margin: coarse ? '180px 0px' : '500px 0px' });
  const fallback = <PcbSkeleton />;

  return (
    <div ref={ref} className={className}>
      {near && (
        <ErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <PcbViewer3D />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
