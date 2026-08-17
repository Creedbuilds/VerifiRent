# VerifiRent Frontend Architecture Bible v1.0

### Official AntiGravity Engineering Reference

---

## 1. Executive Summary & Architectural Philosophy

VerifiRent is designed as an enterprise-grade, high-concurrency property intelligence platform. Every module, component, and utility is structured for maximum scalability, strict type-safety, robust error isolation, and ultra-high performance across sub-Saharan mobile and desktop networks.

---

## 2. Directory & Module Architecture

VerifiRent adopts a **Feature-First Atomic Architecture**, isolating business domains into self-contained feature slices while sharing a foundational design system layer.

```text
VerifiRent/
├── docs/
│   ├── FRONTEND_ARCHITECTURE_BIBLE.md
│   ├── UI_COMPONENT_BIBLE.md
│   └── MOTION_AND_INTERACTION_BIBLE.md
├── src/
│   ├── app/                         # Global providers, router, app-level configuration
│   ├── shared/                      # Global Design System (Atoms, Molecules, Shared Utilities)
│   │   ├── components/              # Buttons, Inputs, Cards, Badges, Modals
│   │   ├── hooks/                   # useReducedMotion, useDebounce, useMediaQuery
│   │   ├── utils/                   # Formatting, date helpers, calculations
│   │   └── types/                   # Common domain contracts & interfaces
│   ├── features/                    # Domain-driven feature Slices
│   │   ├── intro/                   # 8-scene onboarding sequence & transitions
│   │   ├── neighborhood/            # Search, livability scoring, maps & metrics
│   │   ├── compare/                 # Side-by-side rent & infrastructure comparison
│   │   ├── reviews/                 # Verified tenant feedback & safety audits
│   │   └── auth/                    # Tenant & landlord authentication flow
│   └── index.css                    # Tailwind CSS v4 design tokens & theme overrides
```

---

## 3. Atomic Component Taxonomy

1. **Atoms**: Pure, stateless primitives (`Button`, `Input`, `Badge`, `Avatar`, `Spinner`, `Icon`).
2. **Molecules**: Functional combinations (`SearchBar`, `MetricCard`, `RatingBadge`, `FilterChip`).
3. **Organisms**: Domain-rich sub-systems (`Header`, `HeroSection`, `FeaturesGrid`, `NeighborhoodShowcase`, `IntroSequence`).
4. **Templates**: Page layout skeletons (`LandingTemplate`, `DashboardTemplate`).
5. **Pages**: Route-level orchestrators consuming templates and feature hooks.

---

## 4. State Management & Data Flow

- **Local UI State**: `useState` / `useReducer` inside atomic components.
- **Server Data & Caching**: TanStack Query (React Query) pattern for API caching and stale-while-revalidate data pipelines.
- **Form State**: Uncontrolled components with React Hook Form + Zod schema validation.
- **Global Preferences**: React Context for Theme & Motion Accessibility (`prefers-reduced-motion`).

---

## 5. Performance & Accessibility Standards

- **Budget**: First Contentful Paint (FCP) < 1.2s, Largest Contentful Paint (LCP) < 2.0s.
- **Accessibility**: WCAG 2.1 AA Compliance, ARIA roles on all interactive cards, keyboard navigation (`Tab`, `Esc` for intro skip).
- **Motion Controls**: Automatic motion reduction when `prefers-reduced-motion: reduce` is enabled.
