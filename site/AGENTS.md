# Project Guide

## Architecture

This is a static Vite marketing site deployed on Netlify. The site intentionally avoids a component framework because the page is small, content-driven, and benefits from minimal client-side JavaScript.

## Key Directories

- `index.html`: all semantic page sections and Russian-language content
- `src/styles.css`: the complete visual system, responsive layouts, and animation rules
- `src/main.js`: mobile navigation state and Intersection Observer behavior
- `public/assets`: local images and downloadable company materials

## Conventions

- Keep visible copy in Russian unless the requested feature requires another language.
- Reuse the CSS custom properties in `:root` for colors and global visual decisions.
- Preserve the industrial editorial direction: warm neutral surfaces, orange accents, asymmetrical layouts, and restrained motion.
- Keep JavaScript progressive and dependency-free where practical.
- Use semantic HTML, descriptive image alt text, visible focus behavior, and reduced-motion support.
- Keep the direct contact phone in `tel:` links so the mobile conversion path remains simple.

## Non-obvious Decisions

The hero uses the same local photograph twice: a mirrored blurred layer creates the atmospheric background, while an unmirrored clipped layer keeps the worker sharp and in the original position. The project images supplied by the client are already composed as before/after comparisons, so they are displayed without destructive cropping on smaller screens.

Do not add persistent storage unless the product scope changes to collect or manage user submissions. If that happens, use Netlify platform primitives and follow the repository's Netlify skill instructions.

The `#order` section now collects lead submissions (name, phone, comment) via native Netlify Forms (`data-netlify="true"` on the form in `index.html`, submitted via `fetch` in `src/main.js`). No backend, database, or serverless function was added — Netlify parses the static form markup at build time and stores submissions in the site's Forms dashboard. Keep the form's `name` attribute (`contact-request`) and the hidden `form-name` input in sync if either changes, or Netlify will stop matching submissions to the form.
