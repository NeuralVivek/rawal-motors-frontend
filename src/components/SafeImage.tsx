import { useState } from 'react';
import { isSafeMediaUrl } from '../lib/utils.ts';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackSrc?: string;
  eager?: boolean;
  priority?: boolean;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackSrc,
  eager = false,
  priority = false,
  srcSet,
  sizes,
  width,
  height,
}: SafeImageProps) {
  const [fallbackForSrc, setFallbackForSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const primarySrc = isSafeMediaUrl(src);
  const safeFallbackSrc = isSafeMediaUrl(fallbackSrc);
  const usingFallback = fallbackForSrc === primarySrc;
  const failed = failedSrc === primarySrc;
  const safeSrc = usingFallback ? safeFallbackSrc : primarySrc || safeFallbackSrc;

  if (!safeSrc || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAECEF] to-[#DDE1E7] text-[#141619] rounded-xl select-none px-4 py-3 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#64748B]">
          OEM Spec
        </span>
        {fallbackLabel && (
          <span className="text-xs font-semibold text-center mt-1 line-clamp-2 text-[#141619]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      srcSet={!usingFallback ? srcSet : undefined}
      sizes={!usingFallback ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => {
        if (!usingFallback && primarySrc && safeFallbackSrc && primarySrc !== safeFallbackSrc) {
          setFallbackForSrc(primarySrc);
          return;
        }
        setFailedSrc(primarySrc);
      }}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
