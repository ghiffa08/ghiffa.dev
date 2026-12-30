import React, { useState, useEffect } from 'react';

/**
 * TypewriterText Atom
 * Types out text letter-by-letter once triggered, with layout stability and a sleek cursor.
 * Guarantees zero line-wrapping with whitespace-nowrap.
 */
export function TypewriterText({
  text = 'about me',
  delay = 650,
  speed = 90,
  trigger = true,
  cursorClassName = 'w-[3px] h-[0.85em] bg-[#FF5500] ml-1 sm:ml-1.5',
  fadeCursorAfterMs = 2500
}) {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const hasTypedOnceRef = React.useRef(false);

  useEffect(() => {
    if (!trigger) return;

    if (hasTypedOnceRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(text);
      setShowCursor(false);
      return;
    }

    let timeoutId = null;
    let intervalId = null;
    let cursorTimeoutId = null;

    timeoutId = setTimeout(() => {
      let currentIndex = 0;

      intervalId = setInterval(() => {
        currentIndex += 1;
        setDisplayText(text.slice(0, currentIndex));

        if (currentIndex >= text.length) {
          clearInterval(intervalId);
          hasTypedOnceRef.current = true;
          if (fadeCursorAfterMs > 0) {
            cursorTimeoutId = setTimeout(() => {
              setShowCursor(false);
            }, fadeCursorAfterMs);
          }
        }
      }, speed);
    }, delay);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
      if (cursorTimeoutId) clearTimeout(cursorTimeoutId);
    };
  }, [trigger, text, delay, speed, fadeCursorAfterMs]);

  return (
    <span className="relative inline-flex items-center whitespace-nowrap">
      <span className="sr-only">{text}</span>
      {/* Reserve the full line and show it immediately when motion is reduced. */}
      <span className="motion-safe:invisible select-none whitespace-nowrap flex items-center" aria-hidden="true">
        <span>{text}</span>
        <span className={`hidden motion-safe:inline-block ${cursorClassName} shrink-0`} />
      </span>
      {/* Active typing text layer */}
      <span className="absolute inset-0 hidden motion-safe:flex items-center whitespace-nowrap" aria-hidden="true">
        <span className="whitespace-nowrap">{displayText}</span>
        <span
          className={`inline-block ${cursorClassName} shrink-0 transition-opacity duration-300 ${
            showCursor ? 'opacity-100 animate-pulse' : 'opacity-0'
          }`}
        />
      </span>
    </span>
  );
}
