import { useRef } from 'react';
import { useInView } from 'framer-motion';

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 36,
  duration = 0.85,
  margin = '-40px 0px -20px 0px',
  style,
  ...props
}) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin });

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${className}`}
      data-revealed={visible || undefined}
      style={{
        '--reveal-delay': `${delay}s`,
        '--reveal-duration': `${duration}s`,
        '--reveal-distance': `${y}px`,
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
}
