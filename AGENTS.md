# Agents Guide

## Design Context

### Users

Potential employers, collaborators, and fellow developers visiting Aditya's personal portfolio (iditya.dev). They arrive with intent -- evaluating competence, browsing projects, or reading technical writing. They're typically developers or technical hiring managers who appreciate craft and can recognize quality engineering. The job to be done: quickly assess whether Aditya is someone worth working with, hiring, or following.

### Brand Personality

**Curious, crafted, focused.**

- **Voice:** Direct, technical, no fluff. Speaks through the work, not about it.
- **Tone:** Confident without being loud. The quiet competence of someone who builds things well and lets the output speak.
- **Emotional goals:** Visitors should feel: "This person is legit" (credibility), "This is cool as hell" (intrigue), "I'll remember this one" (distinctiveness), and "Clean and professional" (polish).

### Aesthetic Direction

**Editorial monochrome with developer-native detail.** Inspired by the restrained
portfolio treatment at ifeelsam.dev and the Vercel/Linear school of design:
quiet surfaces, readable typography, deliberate spacing, and technical details
used as texture rather than as the entire interface.

**Visual identity:**
- Inter-first typography, with JetBrains Mono reserved for code and compact metadata
- Strict grayscale palette with no decorative accent hue
- Layered canvas, shell, card, and muted surfaces in both themes
- A 768px content shell with a sticky navigation bar attached directly above it
- Zero-radius shells, cards, tags, and controls with consistently sharp edges
- Dotted field texture, tonal home sections, and fine 1px dividers as restrained developer details
- Quiet background-color hovers instead of translated or offset card effects
- Comfortable 14-16px body copy with 10-11px reserved for metadata

**References:** ifeelsam.dev, Vercel, Linear -- for monochrome confidence,
readable density, restrained surfaces, and a strong sense of polish.

**Anti-references:**
- Generic template portfolios with stock gradients or oversized glass effects
- Over-animated sites with excessive parallax and scroll-jacking
- Corporate/enterprise blandness
- Overly playful/cute aesthetics with cartoon illustrations

### Design Principles

1. **Readability before metaphor.** Developer-native details should support the
   content, never force every interface element to resemble a terminal.

2. **Monochrome discipline.** The grayscale palette is the full visual
   language. Active and interactive states use contrast, weight, borders, and
   underlines rather than a decorative accent hue.

3. **Breathing room with structure.** Use generous section padding, clear type
   hierarchy, and fine dividers. Metadata can stay compact; primary content
   must remain comfortably readable.

4. **Craft in the details.** Sharp shells, compact cards, dotted fields,
   graduated grayscale section surfaces, quiet shadows, and controlled hover
   fills should feel consistent across every page. Avoid ornamental motion and
   offset hover tricks.

5. **Performance is aesthetic.** Fast loads, instant transitions, and no jank.
   Animation exists to communicate state, not to impress.

### Technical Constraints

- **Accessibility:** WCAG AA compliance. Maintain sufficient contrast ratios (4.5:1 for normal text, 3:1 for large text), keyboard navigation, screen reader support, and respect `prefers-reduced-motion`.
- **Theme:** Dark mode default, full light mode support. All components must work in both themes.
- **Typography:** `font-sans` (Inter) for interface and reading content. Use `font-mono` (JetBrains Mono) only for code, keyboard hints, numeric identifiers, and compact technical metadata.
- **Border radius:** `0rem` throughout the interface. Sharp corners are a core part of the visual identity.
- **Max width:** `max-w-3xl` (768px) for the bordered content shell and attached sticky navigation.
- **Color:** Grayscale only. Light uses `#f7f7f5` canvas with white surfaces; dark uses `#0f0f0f` canvas, `#1a1a1a` surfaces, `#242424` muted surfaces, and `#2e2e2e` borders.
- **Shadows:** Quiet elevation only: subtle in light mode and restrained in dark mode.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
