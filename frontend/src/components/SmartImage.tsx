import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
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

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${aspectClassName} ${className}`}
      loading="lazy"
    />
  );
}
