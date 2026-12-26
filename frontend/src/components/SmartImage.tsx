import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  layout?: 'frame' | 'detail';
  className?: string;
  aspectClassName?: string;
}

export function SmartImage({
  src,
  alt,
  layout = 'frame',
  className = '',
  aspectClassName = '',
}: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (failedSrc === src || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0D2F24] via-[#14533C] to-[#1E3B30] text-[#FBF9F5]/85 p-6 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 text-[#D5B166] mb-2" strokeWidth={1.5} />
        <p className="text-xs font-medium tracking-wide max-w-[180px] leading-relaxed">
          {alt}
        </p>
      </div>
    );
  }

  // On detail pages, size the poster itself instead of filling a thumbnail frame.
  if (src.startsWith('/alfalah/poster/')) {
    if (layout === 'detail') {
      return (
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka poster ${alt} dalam ukuran penuh di tab baru`}
          className="block mx-auto w-fit max-w-full cursor-zoom-in rounded-lg focus-visible:outline-offset-4"
        >
          <img
            src={src}
            alt={`Poster · ${alt}`}
            onError={() => setFailedSrc(src)}
            className="block w-auto h-auto max-w-full max-h-[min(76svh,48rem)] object-contain rounded-lg ring-1 ring-line"
          />
        </a>
      );
    }

    return (
      <div className="relative isolate h-full w-full overflow-hidden bg-[#F6F4EC]">
        <img
          aria-hidden="true"
          alt=""
          src={src}
          loading="lazy"
          className="absolute inset-0 -z-10 size-full scale-125 object-cover opacity-45 blur-2xl"
        />
        <img
          src={src}
          alt={alt ? `Poster · ${alt}` : ''}
          loading="lazy"
          onError={() => setFailedSrc(src)}
          className="absolute inset-0 m-auto max-h-full max-w-full object-contain"
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={`object-cover ${aspectClassName} ${className}`}
      loading="lazy"
    />
  );
}
