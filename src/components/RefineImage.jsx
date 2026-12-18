'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RefineFrame } from './RefineFrame';
import { getOptimizedImageUrl } from '../utils/cloudinary';

// Global cache of resolved images so images only refine once and stay crisp on scroll
const RESOLVED_IMAGES = new Set();

const isLightweightDevice = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: coarse), (max-width: 767px), (prefers-reduced-motion: reduce)').matches;

export function RefineImage({
  src,
  alt = '',
  aspectRatio = '4 / 3',
  width = '100%',
  radius = 16,
  background = 'transparent',
  color = '#f5f5f5',
  className = '',
  imgClassName = '',
  style = {},
  showStatus = false,
  sweep = true,
  stageDuration = 400,
  hideAfter = 1200,
  onClick,
  loading = 'lazy',
  priority = false,
  crossOrigin = 'anonymous',
  fallbackSrc,
  srcSet: customSrcSet,
  sizes: customSizes,
  ...rest
}) {
  const [lightweight] = useState(isLightweightDevice);
  const optimizedSrc = getOptimizedImageUrl(src, { width: priority ? 1200 : 800 }) || src;
  const autoSrcSet =
    !customSrcSet && typeof src === 'string' && src.includes('res.cloudinary.com')
      ? [400, 640, 800, 1200]
          .map((w) => `${getOptimizedImageUrl(src, { width: w })} ${w}w`)
          .join(', ')
      : customSrcSet;
  const autoSizes =
    customSizes ||
    (autoSrcSet
      ? priority
        ? '(min-width: 960px) 896px, 100vw'
        : '(min-width: 1024px) 380px, (min-width: 768px) 46vw, 94vw'
      : undefined);

  const isAlreadyLoaded = Boolean(optimizedSrc && RESOLVED_IMAGES.has(optimizedSrc));
  const [status, setStatus] = useState(isAlreadyLoaded || lightweight ? 'complete' : 'generating');
  const imgRef = useRef(null);
  const timersRef = useRef([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const startSequence = useCallback(() => {
    if (lightweight || !optimizedSrc || RESOLVED_IMAGES.has(optimizedSrc)) {
      setStatus('complete');
      return;
    }
    clearAllTimers();
    setStatus('generating');
    const t1 = setTimeout(() => {
      setStatus('refining');
      const t2 = setTimeout(() => {
        if (optimizedSrc) RESOLVED_IMAGES.add(optimizedSrc);
        setStatus('complete');
      }, stageDuration);
      timersRef.current.push(t2);
    }, stageDuration);
    timersRef.current.push(t1);
  }, [lightweight, optimizedSrc, stageDuration, clearAllTimers]);

  useEffect(() => {
    if (lightweight) return undefined;
    if (!optimizedSrc || RESOLVED_IMAGES.has(optimizedSrc)) {
      setStatus('complete');
      return undefined;
    }
    if (imgRef.current?.complete && imgRef.current?.naturalWidth) {
      startSequence();
    } else {
      setStatus('generating');
    }
    return clearAllTimers;
  }, [lightweight, optimizedSrc, startSequence, clearAllTimers]);

  const handleLoad = (e) => {
    if (!lightweight) {
      if (optimizedSrc && RESOLVED_IMAGES.has(optimizedSrc)) {
        setStatus('complete');
      } else {
        startSequence();
      }
    }
    if (rest.onLoad) rest.onLoad(e);
  };

  const handleError = (e) => {
    if (fallbackSrc && e.target.src !== fallbackSrc) {
      e.target.removeAttribute('srcset');
      e.target.src = fallbackSrc;
      if (!lightweight) setStatus('generating');
      return;
    }
    if (!lightweight) setStatus('error');
    if (rest.onError) rest.onError(e);
  };

  // Fast hardware-composited native path for mobile/touch & reduced-motion devices:
  // skips allocating 7 offscreen canvases + 60fps mosaic strip loops during touch scroll.
  if (lightweight) {
    const formattedWidth = typeof width === 'number' ? `${width}px` : (width || '100%');
    const formattedRadius = typeof radius === 'number' ? `${radius}px` : radius;
    const hasFixedAspect = aspectRatio && aspectRatio !== 'auto' && aspectRatio !== 'none';

    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{
          width: formattedWidth,
          aspectRatio: hasFixedAspect ? aspectRatio : undefined,
          borderRadius: formattedRadius,
          background,
          ...style
        }}
      >
        <img
          ref={imgRef}
          src={optimizedSrc}
          srcSet={autoSrcSet}
          sizes={autoSizes}
          alt={alt}
          loading={priority ? 'eager' : loading}
          fetchPriority={priority ? 'high' : rest.fetchPriority}
          decoding="async"
          className={`w-full h-full object-cover ${imgClassName}`}
          onLoad={handleLoad}
          onError={handleError}
          onClick={onClick}
          {...rest}
        />
      </div>
    );
  }

  return (
    <RefineFrame
      status={status}
      aspectRatio={aspectRatio}
      width={width}
      radius={radius}
      background={background}
      color={color}
      stageDuration={stageDuration}
      sweep={sweep}
      showStatus={showStatus}
      hideAfter={hideAfter}
      className={className}
      style={style}
      onRetry={() => {
        setStatus('generating');
        if (imgRef.current) {
          const currentSrc = imgRef.current.src;
          imgRef.current.src = '';
          imgRef.current.src = currentSrc;
        }
      }}
    >
      <img
        ref={imgRef}
        src={optimizedSrc}
        srcSet={autoSrcSet}
        sizes={autoSizes}
        alt={alt}
        loading={priority ? 'eager' : loading}
        fetchPriority={priority ? 'high' : rest.fetchPriority}
        decoding="async"
        crossOrigin={crossOrigin}
        className={`w-full h-full object-cover ${imgClassName}`}
        onLoad={handleLoad}
        onError={handleError}
        onClick={onClick}
        {...rest}
      />
    </RefineFrame>
  );
}

export default RefineImage;
