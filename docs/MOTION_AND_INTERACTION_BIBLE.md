# VerifiRent Motion & Interaction Bible v1.0

### Official Motion Guidelines & Animation Standards

---

## 1. Core Principles

1. **Calm & Purposeful**: Animation must guide attention, never distract. No loud bouncing, no heavy parallax.
2. **Natural Easing**: Use Apple/Stripe cubic-bezier curve `[0.16, 1, 0.3, 1]` for ultra-smooth transitions.
3. **Staggered Progression**: Related elements animate sequentially with 120ms–150ms delays.
4. **Accessibility First**: Respect `prefers-reduced-motion` at all times.

---

## 2. Timing Standards

- **Micro interactions**: 120ms – 180ms
- **Cards & Items**: 250ms
- **Section Transitions**: 300ms – 450ms
- **Page & Scene Transitions**: 350ms – 500ms

---

## 3. Intro Sequence Timeline (20–35 Seconds)

| Scene | Time Window | Animation Mechanics |
|---|---|---|
| **Scene 1 — Darkness** | 0.0s – 2.5s | Terminal fade-in; typewriter string `"Initializing VerifiRent..."` |
| **Scene 2 — Grid Awakens** | 2.5s – 5.5s | Subtle scale up 0.96 -> 1.0; pulsing node rings & network stroke drawing |
| **Scene 3 — Logo Formation** | 5.5s – 8.5s | SVG pathLength drawing (Location Pin -> Checkmark -> V -> Roofline) |
| **Scene 4 — Mission Statement** | 8.5s – 13.5s | Vertical upward shift; typography slide-up fade |
| **Scene 5 — Product Pillars** | 13.5s – 18.5s | Staggered 6-card grid reveal (150ms delay between cards) |
| **Scene 6 — Intelligence Preview** | 18.5s – 24.5s | Simulated typing `"Yaba"`, dropdown reveal, 0 -> 88 score counter |
| **Scene 7 — Vision** | 24.5s – 29.5s | Vision statement fade -> AntiGravity attribution reveal |
| **Scene 8 — Continuous Application Enter** | 29.5s+ | Crossfade transition directly into Landing Page |
