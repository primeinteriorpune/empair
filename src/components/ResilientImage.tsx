import {useState} from 'react';
import {Armchair} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'Empire Interior',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A] via-[#222222] to-[#0D0D0D] text-[#C8A96E] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Armchair className="w-8 h-8 mb-2 opacity-70" strokeWidth={1.5} />
        <span className="font-serif text-sm tracking-wide text-[#E8D2A2]">
          {fallbackTitle}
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
