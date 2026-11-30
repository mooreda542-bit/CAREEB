import React, { useState } from 'react';
import { Image as ImageIcon, ShoppingBag } from 'lucide-react';

/**
 * QAREEB AppImage — Resilient image component with loading & fallback handling
 */
export function AppImage({
  src,
  alt = '',
  className = '',
  containerClassName = '',
  fit = 'cover', // 'cover' | 'contain' | 'fill'
  fallbackIcon: FallbackIcon = ShoppingBag,
  fallbackText = '',
  loading = 'lazy',
  ...props
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // If no source provided or error occurred, render neutral fallback
  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 p-4 text-center select-none ${containerClassName}`}
        role="img"
        aria-label={alt || 'Image placeholder'}
      >
        <FallbackIcon className="w-10 h-10 opacity-40 mb-1" />
        {fallbackText && (
          <span className="text-[11px] font-medium opacity-60 truncate max-w-full px-2">
            {fallbackText}
          </span>
        )}
      </div>
    );
  }

  const fitClasses = {
    cover: 'object-cover',
    contain: 'object-contain',
    fill: 'object-fill',
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-800/60 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onError={() => setHasError(true)}
        onLoad={() => setIsLoaded(true)}
        className={`
          w-full h-full transition-opacity duration-300
          ${fitClasses[fit] || fitClasses.cover}
          ${isLoaded ? 'opacity-100' : 'opacity-0'}
          ${className}
        `}
        {...props}
      />
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 animate-pulse text-slate-300">
          <ImageIcon className="w-6 h-6 opacity-30" />
        </div>
      )}
    </div>
  );
}
