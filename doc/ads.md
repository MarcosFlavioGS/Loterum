# Ads Integration Guide

Loterum is designed to support Google AdSense. The scaffolding is in place;
follow these steps to activate it.

## Current state

- `modules/ads/index.ts` — slot configuration and `adsEnabled()` helper
- `components/ads/AdSlot.tsx` — AdSense `<ins>` tag (production) / placeholder (dev)
- Slot placements used: `home-banner`, `game-footer`

In development, `AdSlot` renders a visible dashed box so layout doesn't shift
during local work. In production, nothing is rendered until `NEXT_PUBLIC_ADSENSE_ID` is set.

## Activation steps

### 1. Sign up and get approved

Apply at [google.com/adsense](https://www.google.com/adsense). Your site must be live
and indexed before Google approves it.

### 2. Get your publisher ID

After approval, your publisher ID looks like `ca-pub-XXXXXXXXXXXXXXXXX`.

### 3. Set the environment variable

```env
# .env.production or hosting environment
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXXX
```

### 4. Enable the AdSense script

Uncomment the `<Script>` block in `app/layout.tsx`:

```tsx
import Script from 'next/script';

// Inside <body>:
<Script
  async
  src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`}
  crossOrigin="anonymous"
  strategy="afterInteractive"
/>
```

Using `strategy="afterInteractive"` defers the AdSense script until after
hydration, which avoids blocking the main thread.

### 5. Create ad units in AdSense dashboard

Create units matching the placements:

| Placement | Recommended type |
|---|---|
| `home-banner` | Display — Horizontal |
| `game-footer` | Display — Horizontal |
| `game-sidebar` | Display — Rectangle (reserved, not yet used) |

### 6. Replace placeholder slot IDs

In `modules/ads/index.ts`, replace `PLACEHOLDER_*` values with the real slot IDs
from your AdSense dashboard.

## Adding more placements

1. Add a new `AdSlotPlacement` value in `modules/ads/index.ts`.
2. Add its config to `SLOT_CONFIG`.
3. Place `<AdSlot placement="..." />` in the relevant page/component.

## Privacy and compliance

- Add a Privacy Policy page disclosing ad personalisation.
- Add a cookie consent banner if you serve users in the EU (GDPR).
- Link the privacy policy in `components/layout/Footer.tsx`.
