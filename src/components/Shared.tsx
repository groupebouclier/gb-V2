import { useState } from 'react';
import {
  FileText,
  FolderOpen,
  Gamepad2,
  Globe,
  PlayCircle,
  Presentation,
  Shield,
  Sparkles,
  Table2,
} from 'lucide-react';
import type { ResourceLink } from '../data/siteData';

export function ResourceIcon({
  kind,
  className = 'h-4 w-4 shrink-0',
}: {
  kind?: ResourceLink['kind'];
  className?: string;
}) {
  switch (kind) {
    case 'slide':
      return <Presentation className={className} />;
    case 'sheet':
      return <Table2 className={className} />;
    case 'video':
      return <PlayCircle className={className} />;
    case 'game':
      return <Gamepad2 className={className} />;
    case 'folder':
      return <FolderOpen className={className} />;
    case 'interactive':
      return <Sparkles className={className} />;
    case 'site':
      return <Globe className={className} />;
    case 'pdf':
    case 'doc':
    default:
      return <FileText className={className} />;
  }
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shield className="h-10 w-10 text-amber-500/70 mb-3" />
        {fallbackTitle && (
          <span className="font-display text-sm font-medium text-zinc-300">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
