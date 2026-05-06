/**
 * Ads module — scaffold for future Google AdSense integration.
 *
 * To enable ads:
 *   1. Add your AdSense publisher ID to the environment variable NEXT_PUBLIC_ADSENSE_ID.
 *   2. Uncomment the script tag in app/layout.tsx.
 *   3. Replace placeholder slot IDs in SLOT_CONFIG with real ad unit IDs from AdSense.
 */

/** Known ad slot placements in the application */
export type AdSlotPlacement = 'home-banner' | 'game-sidebar' | 'game-footer';

/** Configuration for a single ad slot */
export interface AdSlotConfig {
  placement: AdSlotPlacement;
  /** AdSense ad unit ID (ca-pub-XXXXX/YYYYY) */
  slotId: string;
  format: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  /** Minimum viewport width (px) at which this slot is shown */
  minWidth?: number;
}

/** Slot configurations — replace slotId values with real IDs from AdSense */
export const SLOT_CONFIG: Record<AdSlotPlacement, AdSlotConfig> = {
  'home-banner': {
    placement: 'home-banner',
    slotId: 'PLACEHOLDER_HOME_BANNER',
    format: 'horizontal',
  },
  'game-sidebar': {
    placement: 'game-sidebar',
    slotId: 'PLACEHOLDER_GAME_SIDEBAR',
    format: 'rectangle',
    minWidth: 1024,
  },
  'game-footer': {
    placement: 'game-footer',
    slotId: 'PLACEHOLDER_GAME_FOOTER',
    format: 'horizontal',
  },
};

/** Returns true when ads are configured and enabled */
export function adsEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_ADSENSE_ID);
}
