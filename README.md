# FlowrSpot Design System

Token-driven React component library with Storybook documentation.  
Built as a portfolio piece demonstrating a **Figma → tokens → code** pipeline.

---

## Stack

| Layer | Tool |
|---|---|
| Tokens source | JSON (`tokens-source/`) |
| Token build | Style Dictionary |
| Output | CSS custom properties + ES6 named exports |
| Components | React 18 + TypeScript |
| Documentation | Storybook 8 |
| Theming | CSS `data-theme` attribute |

---

## Getting Started

```bash
npm install

# Run Storybook
npm run storybook

# Rebuild tokens (after editing tokens-source/*.json)
npm run build:tokens
```

---

## Token Pipeline

```
tokens-source/
  color.json
  spacing.json
  radius.json
  typography.json
        │
        ▼ style-dictionary build
src/styles/
  tokens.css   → CSS custom properties  (consumed by components)
  tokens.js    → ES6 named exports      (consumed by JS/TS logic)
```

**Figma Variables mirror the same names** — `color/primary`, `font/heading-size`, etc. — creating a lossless design→code contract.

---

## Components

| Component | Variants | Sizes | Accessibility |
|---|---|---|---|
| `Button` | primary / secondary / ghost | sm / md / lg | `aria-busy`, `aria-disabled`, `focus-visible` |
| `Input` | default / error / disabled | — | `aria-invalid`, `aria-describedby`, label association |
| `Badge` | success / warning / info / neutral | — | `aria-label` override |
| `Card` | default / with action / no-padding | — | `<article>` landmark |

---

## Theming / White-label

Components consume only CSS custom properties — swapping a theme is one attribute:

```html
<div data-theme="dark">…</div>
```

Add a new brand by defining a `[data-theme="brand-x"]` block in `tokens.css` that overrides the root variables. No component code changes required.

---

## Storybook Addons

- **Essentials** — controls, actions, docs, viewport
- **a11y** — automated accessibility audit per story
- **Themes** — light/dark toggle in toolbar
