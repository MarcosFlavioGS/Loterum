'use client';

/**
 * Google AdSense slot placeholder.
 *
 * Renders a visible placeholder in development and an AdSense ins-tag in production
 * when NEXT_PUBLIC_ADSENSE_ID is set.
 *
 * Usage:
 *   <AdSlot placement="home-banner" />
 *
 * To activate:
 *   1. Set NEXT_PUBLIC_ADSENSE_ID in your environment.
 *   2. Add the AdSense script tag to app/layout.tsx (see doc/ads.md).
 *   3. Replace placeholder slot IDs in modules/ads/index.ts with real values.
 */

import { SLOT_CONFIG, adsEnabled } from '@/modules/ads';
import type { AdSlotPlacement } from '@/modules/ads';

interface AdSlotProps {
  placement: AdSlotPlacement;
  className?: string;
}

export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const config = SLOT_CONFIG[placement];
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  if (adsEnabled() && publisherId) {
    return (
      <div className={className}>
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={publisherId}
          data-ad-slot={config.slotId}
          data-ad-format={config.format}
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Dev / unconfigured: render a visible placeholder
  if (process.env.NODE_ENV === 'development') {
    return (
      <div
        className={`flex items-center justify-center bg-zinc-100 border-2 border-dashed border-zinc-300 rounded-xl text-zinc-400 text-xs font-mono p-4 min-h-16 ${className}`}
        aria-hidden="true"
      >
        AdSlot · {placement}
      </div>
    );
  }

  return null;
}
