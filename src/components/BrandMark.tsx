import { useState } from 'react';
import { Building2 } from 'lucide-react';
import logoImg from '../assets/logo/guru-hospitality-logo.png';
import footerLogoImg from '../assets/logo/guru-hospitality-logo-light.png';

export const LOGO_URL = logoImg;
export const FOOTER_LOGO_URL = footerLogoImg;

export function BrandMark({ light = false }: { light?: boolean }) {
  const [logoError, setLogoError] = useState(false);

  if (logoError) {
    return (
      <span
        className={`font-display text-xl font-semibold tracking-tight leading-none whitespace-nowrap shrink-0 ${
          light ? 'text-[#F7F5F0]' : 'text-[#0F1F38]'
        }`}
      >
        Guru Hospitality
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center shrink-0 bg-transparent">
      <img
        src={light ? FOOTER_LOGO_URL : LOGO_URL}
        alt="Guru Hospitality"
        referrerPolicy="no-referrer"
        onError={() => setLogoError(true)}
        className={
          light
            ? 'h-24 sm:h-28 w-auto max-w-none object-contain'
            : 'h-[72px] sm:h-[86px] w-auto max-w-none object-contain'
        }
      />
    </span>
  );
}

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Guru Hospitality',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0F1F38] text-[#F7F5F0] p-8 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#C49A45] mb-3" strokeWidth={1.5} />
        <p className="font-display text-xl font-semibold tracking-tight">{fallbackLabel}</p>
        <p className="text-xs text-[#E2DDD3] mt-1">{alt}</p>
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
      loading="eager"
    />
  );
}
