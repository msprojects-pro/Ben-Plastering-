import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#2A2B2F] flex flex-col items-center justify-center p-6 text-center border border-[#C5C6C8]/20"
      >
        <Layers className="w-6 h-6 text-[#C5C6C8] mb-3 stroke-[1.5]" aria-hidden="true" />
        <p className="font-serif text-base text-[#F7F7F5] tracking-wide">
          {fallbackTitle || 'Ben Platt Plastering'}
        </p>
        <p className="text-xs text-[#C5C6C8]/75 mt-1">North Yorkshire, UK</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
