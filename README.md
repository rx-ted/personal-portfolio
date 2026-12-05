# Personal Portfolio (Astro)

A bilingual (English / Chinese) personal portfolio/resume site built with **Astro**, preserving the original layout and interaction style while using a **JSON-driven content source** for easy maintenance.

## Demo

![Demo 1](./public/assets/img/portfolio.png)
![Demo 2](https://picx.19981204.xyz/rest/2026/11/ka4r8nk.png)
![Demo 3](https://picx.19981204.xyz/rest/2026/11/zior8nk.png)

## Features

- **Bilingual routes**: `/` (English) and `/zh/` (Chinese)
- **JSON-driven content**: resume and site content centralized in `src/data/resume.json`, assembled via `src/site/*` for multiple callers
- **Theme & appearance**: comfortable light/dark theme with semantic CSS tokens
- **Interactive UI**: command palette, language switching, and print/PDF-friendly export
- **Astro + TypeScript**: modular client scripts in `src/scripts/*.ts` with static build output

## Template

Use this repository as a starting template for your own portfolio:

- Edit `src/data/resume.json` to update profile, experience, projects, skills, and localized content
- Replace assets in `public/assets/` (avatar, images, CV, etc.) as needed
- Adjust presentation in `src/styles/` (functionally split CSS, entry `index.css`) and data assembly in `src/site/index.ts` when extending fields

## Tech Stack

- [Astro](https://astro.build/)
- [TypeScript](https://www.typescriptlang.org/)
- Vanilla CSS + modular client-side TypeScript

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build (output: dist/)
npm run preview  # Preview production build
```

## Environment Variables

Copy `.env.example` to `.env` for local reference (or configure the same variables in your deployment platform). All integrations are optional and only load in production when configured.

| Variable                        | Purpose                                                                                               |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `PUBLIC_CF_WEB_ANALYTICS_TOKEN` | Cloudflare Web Analytics token. Enables site analytics when set.                                      |
| `PUBLIC_ADSENSE_CLIENT`         | Google AdSense client ID (e.g. `ca-pub-xxxxxxxxxxxxxxxx`). Enables ad script/slot rendering when set. |
| `PUBLIC_ADSENSE_SLOT`           | (Optional) Default AdSense ad slot ID used by `Ads.astro`.                                            |

> Notes:
> - Analytics is mounted globally in layouts (`OriginalLayout.astro` / `LegalLayout.astro`).
> - Ad slots are **opt-in per page** (`showAds={true}`) and should be used sparingly.
> - When enabling ads/analytics, review CSP settings in layouts and update privacy/terms content as needed.

## 许可证

见 [LICENSE](LICENSE)。
