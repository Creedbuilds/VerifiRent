# VerifiRent UI Component Bible v1.0

### Official Design System & Atomic Inventory

---

## 1. Design Tokens & Color Palette

- **Background Dark**: `#07090E` (Deep space luxury slate)
- **Card Glass Surface**: `rgba(15, 20, 28, 0.7)` with `backdrop-filter: blur(12px)`
- **Border Subtle**: `rgba(255, 255, 255, 0.08)`
- **Accent Emerald**: `#10B981` (Verification primary)
- **Accent Cyan**: `#06B6D4` (Infrastructure data)
- **Accent Amber**: `#F59E0B` (Power availability)

---

## 2. Component Specifications

### 2.1 IntroLogo (Atom / SVG Assembly)
- **Props**: `isShiftedUp?: boolean`, `size?: 'normal' | 'large' | 'small'`
- **Behavior**: Animates SVG paths sequentially: Pin (0.8s) -> Checkmark (0.6s) -> V shape (0.6s) -> Roofline (0.7s) with background radial backlight.

### 2.2 IntroGrid (Atom / Canvas Network)
- **Props**: None
- **Behavior**: Renders city mesh grid overlay with 6 pulsing neighborhood nodes (Yaba, VI, Ikeja, Lekki, Surulere, Ikoyi) and dashed vector connection paths.

### 2.3 IntroPreview (Organism / Map Mockup)
- **Props**: None
- **Behavior**: Simulates realistic typing of `"Yaba"`, opens autocomplete dropdown, and animates Livability Score counter from 0 to 88/100 alongside 4 environmental indicators.

### 2.4 SkipButton (Molecule)
- **Props**: `onSkip: () => void`, `currentScene: number`, `totalScenes: number`
- **Behavior**: Renders glassmorphic pill button, progress indicator ring/bar, and responds to `Esc` keyboard shortcut.

### 2.5 Header (Organism)
- **Props**: `onReplayIntro?: () => void`
- **Behavior**: Sticky top navigation bar with brand mark, real-time rental grid status ticker, and search action CTA.

### 2.6 NeighborhoodShowcase (Organism)
- **Props**: None
- **Behavior**: Interactive tab switcher displaying verified livability telemetry across top sub-Saharan tech corridors (Yaba, Victoria Island, Ikeja GRA, Lekki Phase 1).
