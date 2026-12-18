import React, { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';

/**
 * ScrollReveal Atom
 * Best practice: Only animates once on initial view after page load.
 * Once revealed, removes all transforms and transitions so elements are 100% static,
 * preventing any re-animation or re-render overhead when scrolling.
 */
const getMotionProfile = () => {
  if (typeof window === 'undefined') return { reduced: false, coarse: false };
  return {
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    coarse: window.matchMedia('(pointer: coarse)').matches
  };
};

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 36,
  duration = 0.85,
  margin = '-40px 0px -20px 0px',
  ...props
}) {
  const [{ reduced, coarse }] = useState(getMotionProfile);
  const effectiveDelay = coarse ? Math.min(delay, 0.1) : delay;
  const effectiveDuration = coarse ? Math.min(duration, 0.42) : duration;
  const effectiveY = coarse ? Math.min(y, 16) : y;

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin });
  const [hasAnimated, setHasAnimated] = useState(reduced);

  useEffect(() => {
    if (reduced || !isInView || hasAnimated) return undefined;
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, (effectiveDelay + effectiveDuration) * 1000 + 40);
    return () => clearTimeout(timer);
  }, [reduced, isInView, hasAnimated, effectiveDelay, effectiveDuration]);

  if (hasAnimated) {
    return (
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] ${
        isInView ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      style={{
        transform: isInView ? 'translate3d(0, 0px, 0)' : `translate3d(0, ${effectiveY}px, 0)`,
        transitionDuration: `${effectiveDuration}s`,
        transitionDelay: `${effectiveDelay}s`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      {...props}
    >
      {children}
    </div>
  );
}
