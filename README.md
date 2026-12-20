# Ahmed Abobakr - Portfolio

A personal portfolio website for **Ahmed Abobakr**, Data Engineer and Full-Stack Developer, built with plain HTML, CSS and a small amount of vanilla JavaScript - and deployed to GitHub Pages.

**Live site:** https://ahmedbakr78.github.io/ahmed-portfolio/

## Overview

The site is a single responsive page that introduces who I am, what I work with, and four projects worth a closer look:

- **Global Super Store Analysis** - retail data cleaning, SQL modeling and a Power BI dashboard.
- **Little Lemon Booking App** - a Django restaurant menu and table-booking app.
- **Secure Auth Capstone** - authentication and authorization with hashed credentials, JWT and RBAC.
- **Task API** - a validated, tested REST API for task management.

Each project card opens a **case-study modal** with the problem, what I built, and the stack. The page includes a hero, about section, skills grid, project cards, contact card and footer.

## Features

- **Responsive layout** - CSS Grid and Flexbox with breakpoints for tablet (900px), mobile (720px) and small phones (520px).
- **Light / dark theme** - toggled from the header and persisted in `localStorage`; defaults to the operating system preference.
- **Project modals** - open from any project card, close with the X, the overlay, Escape or the Close button, with a keyboard focus trap and focus restore.
- **Tooltips** - on theme toggle, menu button, GitHub links and the modal close button; hover and keyboard-focus on desktop, tap-to-show on touch devices.
- **Mobile navigation** - collapsible menu with `aria-expanded` state, closed by Escape, link click or click outside.
- **Scrollspy navigation** - the header link for the section in view is highlighted with an `aria-current` state.
- **Reveal-on-scroll** - subtle section and card entrances, disabled when the user prefers reduced motion.
- **Accessible by design** - skip link, semantic landmarks, visible focus rings, labelled controls, `aria-modal` dialog, and color contrast checked for both themes.
- **No frameworks, no build step** - three files plus a README; open `index.html` and it runs.

## Tech stack

- HTML5 (semantic landmarks and ARIA)
- CSS3 (custom properties, Grid, Flexbox, media queries, transitions)
- Vanilla JavaScript (theme, modal, tooltips, nav, observers)
- GitHub Pages for hosting

## Project structure

```
uiux-portfolio/
├── index.html     # Page structure and content
├── styles.css     # Design tokens, layout, components, responsive rules
├── app.js         # Theme, modal, tooltips, mobile nav, scroll effects
└── README.md
```

## Run locally

```bash
# Option 1: just open the file
xdg-open index.html

# Option 2: serve it (recommended for a clean localhost URL)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

The repository is public and GitHub Pages is enabled from the **main** branch, root folder:

1. Push the files to `main`.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.
3. The site is published at https://ahmedbakr78.github.io/ahmed-portfolio/.

> `index.html` sits at the repository root, so Pages serves the portfolio directly.

## How Copilot Assisted

GitHub Copilot acted as a pair programmer throughout this project. I set the direction, wrote prompts, reviewed every suggestion, and kept or rewrote the output as needed. Here is how it helped at each step.

### 1. Foundation and CSS generation

- I asked Copilot to scaffold the page shell and a first pass of the stylesheet from a short brief: a modern developer portfolio, light and dark themes, no frameworks.
- Copilot generated the initial **design-token block** (`--bg`, `--surface`, `--accent`, shadows, radii) and the base typography/reset rules. I consolidated duplicated values into variables and tuned the palette for contrast in both themes.
- I used Copilot to draft the hero, skills grid, project cards and footer styles, then adjusted spacing, radii and hierarchy by hand until the page felt cohesive.
- Prompt examples:
  - "Generate CSS custom properties for a light/dark portfolio theme with an indigo accent and accessible contrast."
  - "Style a hero with a gradient headline, status badge and a decorative code window on the right."

### 2. Responsive design suggestions

- I asked Copilot to suggest breakpoints for a single-column-to-multi-column portfolio. It proposed the 900px / 720px / 520px ladder that the final CSS uses.
- Copilot flagged places that would break on narrow screens: the hero's two-column grid, the project card grid, the horizontal stat cards and the header navigation.
- I implemented its suggestions as **Grid collapsing to one column**, a stacked hero visual, a hamburger-style mobile menu, full-width action buttons on small phones, and a `clamp()`-based type scale so headings shrink smoothly between breakpoints.
- I tested the layout at each breakpoint and removed rules that did not earn their place.

### 3. Interactive UI/UX features

- I asked Copilot for interaction patterns that would add real UX value without a framework. It suggested a **persisted theme toggle**, **project detail modals**, **tooltips**, a **scrollspy** and **reveal-on-scroll**; I picked the set and wrote the prompts for each.
- Copilot generated first drafts of `app.js` for:
  - the theme toggle with `localStorage` persistence and `aria-pressed` updates;
  - modal open/close, including a **focus trap**, Escape handling, overlay click-to-close and returning focus to the trigger;
  - hover/focus tooltips plus a tap fallback for touch devices;
  - the mobile nav open/close state and the `IntersectionObserver` scrollspy.
- I hardened the drafts: guarded `localStorage` with `try/catch`, removed `innerHTML` in favor of `textContent`, added the Escape/outside-click cases, and respected `prefers-reduced-motion`.

### 4. Visual polish

- Copilot proposed small finishing touches that made the biggest difference: **gradient text** on the name, a floating code-window hero, animated status dot, per-project thumbnail gradients with icon overlays, card lift on hover, gradient underlines on nav links and a soft radial glow behind the hero.
- I refined the suggestions into a consistent system - one gradient, one radius scale, one shadow scale - instead of a pile of one-off effects.
- I also used Copilot to review the CSS for repeated values and consolidate them into tokens.

### 5. Accessibility and quality checks

- I asked Copilot to review the markup against common accessibility issues. Its suggestions led to the **skip link**, a proper `role="dialog"` with `aria-modal`, `aria-labelledby`/`aria-describedby`, `aria-expanded` on the menu, `aria-current` on the active nav link, `sr-only` hints for new-tab links, and `:focus-visible` outlines.
- Copilot helped spot motion-heavy effects; I wrapped them so they switch off under `prefers-reduced-motion: reduce`.

### Summary against the rubric

| Rubric item | Evidence in this repo |
| --- | --- |
| GitHub repository and GitHub Page | Public repo `ahmed-portfolio`, Pages enabled from `main` root: https://ahmedbakr78.github.io/ahmed-portfolio/ |
| Copilot used for foundational CSS | Design tokens, reset, layout and component styles in `styles.css`, reviewed and refined |
| Copilot for responsive suggestions | Breakpoint ladder and mobile adaptations (hero, grids, stats, nav) |
| Copilot for interactive features | Theme toggle, modal + focus trap, tooltips, scrollspy, reveal in `app.js` |
| Visual enhancements | Gradient system, code-window hero, card hovers, transitions, consistent shadows and radii |
| Summary of Copilot's help | This section |

## License

Personal portfolio content © Ahmed Abobakr. Code free to learn from.
