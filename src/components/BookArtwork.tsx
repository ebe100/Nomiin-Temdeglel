import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface BookArtworkProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  tone?: 'ochre' | 'lapis' | 'neutral';
  className?: string;
}

export function BookArtwork({
  src,
  alt,
  fallbackTitle,
  tone = 'neutral',
  className = '',
}: BookArtworkProps) {
  const [failed, setFailed] = useState(false);

  const fallbackBg =
    tone === 'ochre'
      ? 'from-[#F3EAE0] via-[#EBE0D3] to-[#DFCEBC] text-[#5C3414]'
      : tone === 'lapis'
        ? 'from-[#E6EDF5] via-[#D8E3EF] to-[#C8D7E8] text-[#153966]'
        : 'from-[#EFECE5] via-[#E6E1D7] to-[#D6D0C4] text-[#44403C]';

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-8 text-center ${fallbackBg} ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="mb-3 h-7 w-7 opacity-60" aria-hidden="true" />
        <span className="font-serif text-lg font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
