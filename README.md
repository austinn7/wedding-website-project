# Cinematic Wedding Website (React + TypeScript)

A complete multi-page **starter project** with a cinematic home page and dusty-blue split-screen subpages. All navigation links use **React Router**, so switching between pages works without a full browser refresh.

## Requirements

- Node.js 20.19+ or 22.12+ (newer LTS versions also work)
- npm

## Quick start

```bash
npm install
npm run dev
```

Open the address printed by Vite (typically `http://localhost:5173`).

## Project pages

| URL | Component |
| --- | --- |
| `/` | `src/pages/Home.tsx` |
| `/our-story` | `src/pages/OurStory.tsx` |
| `/details` | `src/pages/Details.tsx` |
| `/travel` | `src/pages/Travel.tsx` |
| `/registry` | `src/pages/Registry.tsx` |
| `/faq` | `src/pages/FAQ.tsx` |
| `/rsvp` | `src/pages/RSVP.tsx` |

`src/components/Layout.tsx` provides the responsive shared header, navigation menu, and footer. `src/components/SplitPage.tsx` makes all subpages follow a consistent style. `src/components/Countdown.tsx` creates the live countdown.

## Customizing

1. Edit `src/siteConfig.ts` for the couple's names, date, and city. **Set `dateISO` with an explicit time-zone offset** for accurate countdowns for guests outside your city (e.g. `2027-10-02T16:00:00-05:00` for Central Daylight Time).
2. Edit each page's `.tsx` file for your real content. Some pages intentionally have placeholder text.
3. Replace `public/images/hero-photo.webp` with your own engagement photo (or change the CSS path). The included image is a softened sample from the concept and is not a photo of you.
4. Replace `public/images/split-photo.webp` for the portrait on subpages.
5. Adjust styles in `src/styles.css` (especially `--blue` and `--ivory` near the top).

## RSVP form: important

The RSVP form is a **front-end demonstration only**. It validates required fields and displays a preview message, but **does not save, send, or share guest information**. Connect a secure backend before publishing it as a real RSVP system. The site's form text makes that limitation clear.

## Build and deploy

```bash
npm run build
npm run preview
```

Build output is in `dist/`. To deploy to Vercel, push the repository to GitHub, import it in Vercel as a Vite project, and deploy. The `vercel.json` file enables direct access and refreshes on client-side routes like `/travel`.

## Learning milestones

- React components and composition (`SplitPage`)
- React Router (`App.tsx`, `Layout.tsx`)
- State and effects (`Countdown`, RSVP form)
- Responsive CSS (`styles.css`)
- Later: API, database, validation, authentication, and safe RSVP handling
