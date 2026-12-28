import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel = 'Visual Preview',
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#141414] ${containerClassName}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#141414] p-8 text-center border border-[#262522]"
        >
          <span className="font-serif text-2xl italic text-[#F2F0EA]/70">{fallbackLabel}</span>
          <span className="mt-2 text-xs text-[#929292]">Replaceable media slot</span>
        </div>
      )}
    </div>
  );
}
