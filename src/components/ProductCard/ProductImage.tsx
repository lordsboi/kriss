import React, { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  imagePosition?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function ProductImage({
  src,
  alt,
  className = '',
  imagePosition = 'object-center',
  loading = 'lazy',
  fallbackLabel,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F4F4] to-[#E8E8EC] text-[#777777] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-8 h-8 text-[#950740] mb-2 opacity-80" aria-hidden="true" />
        <span className="text-xs font-medium text-[#1A1A2E]/75 line-clamp-2 max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${imagePosition} ${className}`}
    />
  );
}
