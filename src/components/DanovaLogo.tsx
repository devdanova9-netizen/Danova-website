import { useState } from 'react';
import { BRAND_LOGO } from '../constants/assets';

interface DanovaLogoProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

export function DanovaLogo({ size = 'md', showWordmark = true }: DanovaLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const frameClass = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textClass = size === 'sm' ? 'text-lg' : 'text-[1.35rem]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {!imgFailed ? (
        <span
          className={`danova-logo-mark-frame relative inline-block overflow-hidden shrink-0 ${frameClass}`}
        >
          <img
            src={BRAND_LOGO}
            alt={showWordmark ? '' : 'Danova logo'}
            aria-hidden={showWordmark ? 'true' : undefined}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="danova-logo-mark-img select-none pointer-events-none"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={`danova-gradient-btn font-display inline-flex items-center justify-center rounded-lg font-bold text-white ${frameClass}`}
        >
          D
        </span>
      )}
      {showWordmark && (
        <span className={`font-display font-bold tracking-[-0.02em] text-white ${textClass}`}>
          Danova
        </span>
      )}
    </span>
  );
}
