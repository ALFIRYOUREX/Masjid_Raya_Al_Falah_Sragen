import { ExternalLink } from 'lucide-react';
import type { ContentSource } from '../types';

export function SourceLink({ source, inverse = false }: { source?: ContentSource; inverse?: boolean }) {
  if (!source || !source.url.startsWith('https://')) return null;
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 ${inverse ? 'text-[#F1CE85]' : 'text-link'}`}
    >
      Sumber · {source.label}
      <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
    </a>
  );
}
