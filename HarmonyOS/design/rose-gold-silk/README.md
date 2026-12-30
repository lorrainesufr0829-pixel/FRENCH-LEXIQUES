# Rose Gold Silk — Background System

A warm, low-contrast surface system for website and mobile app backgrounds.
Decorative layers stay below 15% opacity; the center reading zone settles to a
near-neutral `#FDFBF8` at 88% so body text (`#3A3230`) keeps at least 4.5:1
contrast.

## Deliverables

```text
design/rose-gold-silk/
├── assets/
│   ├── base-gradient-web.svg / .png        # 1920×1080 base gradient layer
│   ├── soft-light-web.svg / .png           # silk fold + cool fog + gold leaf
│   ├── particle-web.svg / .png             # 260 particles, top corners only
│   ├── base-gradient-mobile.svg / .png     # 1080×2340, 180° flow
│   ├── soft-light-mobile.svg / .png
│   └── particle-mobile.svg / .png          # 128 particles (density halved)
├── css/
│   └── rose-gold-silk.css                  # tokens + layer/card/button classes
├── previews/
│   ├── website-16x9.html / .png            # 1920×1080 website preview
│   └── mobile-9x19.5.html / .png           # 1080×2340 mobile preview
└── tools/
    └── generate-svgs.mjs                   # deterministic layer generator
```

All PNG assets have transparent backgrounds except the base gradient layers.
Layer opacities are baked into the SVG/PNG alpha so each export is
production-safe on its own.

## Visual language

| Token | Value | Use |
|---|---|---|
| `--silk-blush` | `#F7E4E1` | Base gradient start |
| `--silk-champagne` | `#F2E2CD` | Base gradient mid stop (45%) |
| `--silk-pearl` | `#FCFAF7` | Base gradient end |
| `--silk-neutral` | `#FDFBF8` | Center content zone (88% radial wash) |
| `--silk-text` | `#3A3230` | Body / heading text |
| `--silk-text-muted` | `#6E615D` | Secondary text (≈5.5:1 on light base) |
| `--silk-accent` | `#C9A227` | Champagne gold accent |
| `--silk-accent-70` | `rgba(201, 162, 39, 0.7)` | Buttons, active states only |
| `--silk-gold-leaf` | `#F0D89A` | Gold leaf / particle highlights |
| `--silk-flow-angle` | `165deg` | Desktop diagonal flow |
| `--silk-flow-angle-mobile` | `180deg` | Mobile top → bottom flow |

### Layered composition

| Layer | Opacity | Blur | Placement |
|---|---|---|---|
| Base gradient | opaque | — | 165° web / 180° mobile; blush → champagne → pearl, warm blush bias upper-right, pearl bias lower-left, `#FDFBF8` center wash |
| Silk-fold light shape | 10–11% | 86–92px (within 60–120px) | Upper-right |
| Cooler fog layer | 5% | 92–104px (within 60–120px) | Upper-left |
| Gold-leaf accent cluster | 12% | 2–3px softening | One cluster, web x≈1700–1846 / mobile x≈996–1142, outside primary content column |
| Gold particles | 14% layer budget | — | 1–2px particles, 260 web / 128 mobile, two top corners only |
| Center neutral wash | 88–90% | — | Center content zone |

## CSS values

```css
/* Base gradient (desktop) */
background-color: #FCFAF7;
background-image:
  radial-gradient(120% 120% at 94% 4%, rgba(247, 228, 225, 0.90) 0%, rgba(247, 228, 225, 0) 58%),
  radial-gradient(120% 120% at 4% 96%, rgba(252, 250, 247, 0.92) 0%, rgba(252, 250, 247, 0) 62%),
  radial-gradient(70% 65% at 50% 50%, rgba(253, 251, 248, 0.88) 0%, rgba(253, 251, 248, 0.88) 55%, rgba(253, 251, 248, 0) 80%),
  linear-gradient(165deg, #F7E4E1 0%, #F2E2CD 45%, #FCFAF7 100%);

/* Frosted glass card */
background: rgba(255, 255, 255, 0.55);
-webkit-backdrop-filter: blur(20px);
backdrop-filter: blur(20px);
box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.7);
border-radius: 28px;

/* Accent (buttons / active states only) */
background: rgba(201, 162, 39, 0.7);
color: #3A3230;
```

### Mobile behaviour

`@media (max-width: 768px), (max-aspect-ratio: 1 / 1)` (or `.silk-bg--mobile`):

- Gradient rotates to `linear-gradient(180deg, #F7E4E1 0%, #F2E2CD 45%, #FCFAF7 100%)`.
- Soft-light layer switches to `soft-light-mobile.svg` (silk fold / fog repositioned for 1080×2340).
- Particle layer switches to `particle-mobile.svg`: 128 particles vs. 260 on web (~half density).
- Content column stays clear of the top-corner particle fields and the right-edge gold-leaf cluster.

## Preview layout rules applied

- Website preview (16:9): primary content column is 1120px centered (x 400–1520); particles live in x ≤ 340 and x ≥ 1580 at the top; the gold-leaf cluster sits at x ≈ 1700–1846, y ≈ 790–890.
- Mobile preview (9:19.5): primary content column is 840px centered (x 120–960); top brand is centered away from corner particles; all text starts below the particle zone; gold-leaf cluster sits at x ≈ 996–1142, y ≈ 1460–1600.
- No text overlaps particles or gold-leaf accents.
- No faces, hard edges, high-saturation pink, or dense glitter are used.
