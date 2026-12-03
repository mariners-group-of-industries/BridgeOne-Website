# BridgeOne icon assets

All icons in this folder are **original artwork created for BridgeOne** — no third-party icon packs,
downloads or hotlinks. There are no licence or attribution requirements.

| Folder | Contents | Format |
| --- | --- | --- |
| `erp/`, `crm/`, `services/`, `integrations/`, `industries/`, `general/` | Semi-3D feature icons (marketing sections) | 160×160 WebP, transparent |
| `ui/glyphs.webp` | UI / dashboard glyph sprite atlas, painted via CSS mask so glyphs inherit `currentColor` | Lossless WebP |

Source of truth: `scripts/icons/icons3d.mjs` (feature icons) and `scripts/icons/glyphs.mjs` (UI glyphs).
Regenerate after editing: `node scripts/icons/build-icons.mjs` (also regenerates
`src/components/ui/glyph-atlas.ts` and `src/components/ui/icon3d-manifest.ts`).

Usage: `<Icon3D name="erp/finance" size={40} />`, `<IconTile name="crm/pipeline" />`,
`import { Check } from "@/components/ui/glyphs"`.
