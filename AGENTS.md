## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project notes

- Design: "Editorial theatre" (cool neutrals, very large type, one terracotta accent and band). Brand tokens are in `src/styles/global.css`; do not add gradients, shadows, a second accent colour or font weight 700. No generated terrain, roots or contour art; photos are plain and cool-toned. The one exception is the 3D world that opens the home page.
- 3D world: markup in `src/components/World.astro`, scene in `src/scripts/world/`, images in `public/world/v1/` (cached for a year, so put changed images in a new folder such as `v2`). Every published article becomes a building by itself, up to 24 per topic. Keep the satellite credits in the last chapter; the licence needs them. Add `?worldtest` to the address for test hooks.
- Interface text lives in `src/i18n/ui.ts` (English and Malay). Page designs live in `src/views/` and are shared by `src/pages/` and `src/pages/ms/`.
- Articles: `src/content/articles/<en|ms>/<slug>.md`, same slug in both languages. Schema in `src/content.config.ts`.
- The CMS config is `public/admin/config.yml`; keep its fields in step with the schema.
