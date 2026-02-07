# CLAUDE.md — AI Assistant Guide for `vilobhmm/website`

## Repository Overview

Personal branding website for **Vilobh Meshram** — AI Researcher, Engineering Lead at Google DeepMind. The site showcases expertise in generative AI, agentic systems, LLMs, machine learning, model quality, and evals.

## Project Status

- **State**: Active — static website
- **Primary language**: HTML, CSS, JavaScript (vanilla)
- **Framework**: None (static site, no build step)
- **Package manager**: None
- **Hosting**: Static files — can be deployed to any static host (GitHub Pages, Netlify, Vercel, etc.)

## Repository Structure

```
/                   # Repository root
├── CLAUDE.md       # This file — AI assistant guide
├── index.html      # Main page — single-page layout with all sections
├── styles.css      # All styles — dark theme, responsive, CSS custom properties
└── script.js       # Minimal JS — nav scroll effect, mobile toggle, scroll reveal
```

## Architecture & Conventions

### Design System

- **Theme**: Dark background (`#0a0a0b`) with indigo accent (`#6366f1`)
- **Fonts**: Inter (body), JetBrains Mono (code/labels) — loaded from Google Fonts
- **CSS custom properties** defined in `:root` — always use variables for colors, spacing, transitions
- **Responsive**: Mobile-first breakpoints at `768px` and `480px`
- **No build tools**: Plain CSS and JS — no preprocessors, bundlers, or transpilers

### HTML Structure

`index.html` is a single-page site with these sections (in order):
1. **Nav** — fixed top bar with scroll effect, mobile hamburger
2. **Hero** — name, tagline, CTA buttons, social links
3. **About** — bio text + highlight stats grid
4. **Expertise** — 6-card grid of focus areas
5. **Experience** — timeline of roles + education cards
6. **Research** — publication cards + profile links
7. **Open Source** — OpenStack contribution cards
8. **Contact** — social/profile link cards
9. **Footer**

### CSS Organization

`styles.css` is organized by section, top to bottom:
- Reset & base → Layout → Buttons → Nav → Hero → About → Expertise → Timeline → Education → Publications → Open Source → Contact → Footer → Responsive

### JavaScript

`script.js` is minimal:
- Nav scroll border effect
- Mobile nav toggle
- IntersectionObserver for fade-in on scroll

## Development Workflow

### Getting Started

1. Clone the repository
2. Open `index.html` in a browser (no install or build step needed)
3. Or use any local server: `python3 -m http.server 8000`

### Making Changes

| Task | How |
|------|-----|
| Preview | Open `index.html` in browser or run `python3 -m http.server` |
| Edit content | Modify `index.html` directly |
| Edit styles | Modify `styles.css` — use CSS custom properties from `:root` |
| Edit behavior | Modify `script.js` |

## Git Conventions

- **Branch naming**: Feature branches should use descriptive names (e.g., `feature/add-nav`, `fix/mobile-layout`)
- **Commit messages**: Use clear, imperative-mood messages (e.g., "Add navigation component", "Fix mobile responsive layout")
- **Default branch**: `main`
- Never force-push to the default branch
- Keep commits focused — one logical change per commit

## Code Conventions

- **HTML**: Semantic elements, BEM-ish class naming (section-based prefixes like `hero-title`, `pub-card`)
- **CSS**: Use custom properties from `:root` for colors/spacing. Section styles are grouped together. Mobile styles in `@media` blocks at the end.
- **JS**: Vanilla JS only. Keep it minimal — no frameworks or libraries.
- **External links**: Always use `target="_blank" rel="noopener"` and include `aria-label` for icon-only links
- **SVGs**: Inline SVGs for icons (no icon library dependency)

## Key External Links

These URLs are referenced in the site. Keep them in sync if profiles change:

| Profile | URL |
|---------|-----|
| LinkedIn | `https://www.linkedin.com/in/vilobhmeshram/` |
| GitHub | `https://github.com/vilobhmm` |
| Google Scholar | `https://scholar.google.com/citations?user=R1eJGggAAAAJ&hl=en` |
| DBLP | `https://dblp.org/pid/73/10367.html` |
| Academia.edu | `https://osu.academia.edu/VMeshram` |

## AI Assistant Guidelines

When working in this repository:

1. **Read before writing** — Always read existing files before modifying them
2. **Follow existing patterns** — Match the dark theme, section structure, and class naming conventions
3. **Keep changes minimal** — Only change what is necessary to accomplish the task
4. **Don't over-engineer** — This is a static site; avoid adding frameworks, build tools, or unnecessary complexity
5. **Use CSS custom properties** — Never hardcode colors or spacing; use the `:root` variables
6. **Maintain responsiveness** — Test changes at mobile breakpoints (768px, 480px)
7. **Update this file** — When new sections, pages, or patterns are added, update CLAUDE.md
8. **Security** — Never commit secrets, API keys, or credentials. All links should use HTTPS.
9. **Accessibility** — Use semantic HTML, `aria-label` for icon links, sufficient color contrast
