# RealNet Work Flow — Design Brief

**Aesthetic**: Premium, calm productivity dashboard with futuristic elements. Polished, organized, professional — not toy-like.
**Tone**: Sophisticated, accessible, focused. Confidence through restraint.

## Color Palette

| Role | Light | Dark | Night |
|------|-------|------|-------|
| **Primary** | 0.52 0.25 255 | 0.70 0.22 200 | 0.64 0.20 210 |
| **Accent** | 0.50 0.28 265 | 0.68 0.24 190 | 0.62 0.22 205 |
| **Destructive** | 0.58 0.25 20 | 0.66 0.21 25 | 0.60 0.20 25 |
| **Foreground** | 0.15 0.015 260 | 0.93 0.008 260 | 0.88 0.006 260 |
| **Background** | 0.98 0.003 260 | 0.10 0.015 260 | 0.05 0.008 260 |
| **Muted** | 0.92 0.015 260 | 0.22 0.03 265 | 0.14 0.020 265 |
| **Border** | 0.92 0.01 260 | 0.24 0.025 265 | 0.16 0.018 265 |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| **Display** | Space Grotesk 600–700 | Headlines, tool names, high-hierarchy UI |
| **Body** | DM Sans 400–500 | Paragraphs, descriptions, labels |
| **Mono** | JetBrains Mono 400–500 | Code, technical data, JSON formatter |

## Structural Zones

| Zone | Treatment | Theme Variation |
|------|-----------|------------------|
| **Header/Nav** | Solid card surface with subtle border. Sidebar on left. | Light: white bg, dark border. Dark: card bg, 0.22 0.03 265. Night: 0.08 0.015 265. |
| **Main Content** | Grid layout with organized tool cards. Background base color. | All themes use background variable with 1px border utility cards. |
| **Tool Card** | Elevated surface, 4px rounded, subtle shadow (0 2px 8px). Hover: +4px Y translate, elevated shadow. | Consistent across themes. Accent glow on active/favorite. |
| **Footer** | Minimal. Muted background with border-top. | 50% opacity muted background. |

## Elevation & Depth

- **shadow-card**: 0 2px 8px rgba(0,0,0,0.05) — default interactive surfaces
- **shadow-elevated**: 0 8px 32px rgba(0,0,0,0.08) — modals, high z-index
- **card-hover**: 0 12px 32px rgba(0,0,0,0.15) — hover state escalation
- **No glow abuses**: accent glow used sparingly for active/favorite states only.

## Spacing & Rhythm

- **Base unit**: 4px (Tailwind default)
- **Content padding**: 1.5rem (6 units) inside cards
- **Gap between cards**: 1rem (4 units)
- **Section margin**: 2rem (8 units)
- **Density**: Medium — clean grid with breathing room, not cramped.

## Motion & Interaction

- **Default transition**: all 0.2s ease (premium-transition utility)
- **Float animation**: 3s ease-in-out infinite (subtle vertical breathing)
- **Hover escalation**: card-hover + Y translate -4px
- **Entrance**: fade-in 0.4s or scale-in 0.2s depending on context
- **Choreography**: Staggered entrance for tool grid (handled in component logic)

## Component Patterns

- **Button hierarchy**: Primary (solid accent), Secondary (muted bg), Ghost (text only)
- **Input styling**: 1px border-input, 4px radius, focus: ring 2px
- **Card style**: bg-card, border-border, shadow-card, rounded-lg
- **Active/Favorite**: Accent glow + primary text color
- **Drag-and-drop**: opacity-50 during drag, smooth drop animation

## Signature Detail

- **Spinning star logo**: 8s rotation, placed in header, serves as app identity anchor
- **Three-mode system**: Light/Dark/Night themes deeply integrated, not superficial
- **Premium touches**: Refined shadows (never harsh), subtle borders (never thick), smooth transitions (never jarring)

## Three Themes Visual Summary

1. **Light**: Bright, minimal. White backgrounds with soft greys. Blue-toned primary for clarity.
2. **Dark**: Sophisticated. Deep card backgrounds (0.14 0.022 265) with lifted blue primary (0.70 0.22 200).
3. **Night**: Extreme dark. Near-black backgrounds (0.05 0.008 260) with glowing blue accents for contrast. Minimal chroma for eye comfort.

## Constraints

- No use of raw hex or rgb() colors in components — only OKLCH tokens
- All tool features fully functional (no stubs)
- localStorage encryption for data privacy
- Responsive: mobile-first design with breakpoints at sm/md/lg
- Accessibility: AA+ contrast ratios across all themes
