---
name: workspace-instructions
description: "Workspace-level instructions for the lab01-02 web project. Use when editing or reviewing `index.html` and `style.css` (layout, semantics, accessibility, small live-preview tasks)."
applyTo:
  - "**/index.html"
  - "**/style.css"
---

## Purpose
Keep agent behavior consistent for this small static web project: prefer semantic HTML, minimal CSS, and live-preview suggestions that don't require build steps.

## Key Conventions
- HTML: prefer semantic tags (header, nav, main, footer). Keep inline scripts/styles minimal.
- CSS: use simple, global selectors; prefer variables for repeated values where helpful.
- Accessibility: include alt text for images and logical heading order.

## Quick Commands
- Open `index.html` in browser for live preview.

## When to Use
- Use these instructions for edits that touch `index.html` or `style.css`, layout tweaks, or accessibility fixes.

## Example Prompts
- "Improve semantic structure and accessibility of `index.html`."
- "Simplify `style.css` and extract repeating values to CSS variables."

## Next Steps
- Add project-specific prompts under `.github/prompts/` if you want quick one-shot tasks.
- If the project grows, split rules into `.github/instructions/` with `applyTo` globs per feature.
