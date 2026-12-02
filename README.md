# The Pinies

> **Preview: the full template is being built by the Pinies.** This repository is a small working EmDash site: its home page is the accepted design, and the rest is EmDash's own `portfolio-cloudflare` template. The Pinies' real build lands here later.

An illustrated EmDash portfolio: a studio's team, its work as ticket stubs, and each piece's record.

The work's records and the About page are EmDash content, seeded from `seed/seed.json` and edited in the admin or, with EmDash's Edit mode turned on, in place on the page itself: a record's title, client, year, summary, picture and story, and the About page's title and text. The preview home, the Contact page, the Work page's heading and the About page's side panel are still written in the pages, so Edit mode does not reach them.

![The Pinies' home page](.piny/preview.webp)

## Demo

The live demo: [the-pinies.piny.cloud](https://the-pinies.piny.cloud/).

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/the-pinies`, then `pnpm install` and `pnpm dev`, and open `/_emdash/admin` to set up the site.

It needs Node 22 or later and pnpm. On Cloudflare it uses a D1 database (`DB`) and an R2 bucket (`MEDIA`), as EmDash's Cloudflare templates do.

## Build and deploy it

It runs on Cloudflare Workers and keeps its content in Cloudflare's services, named in `wrangler.jsonc`: a D1 database (`DB`) and an R2 bucket for media (`MEDIA`). To put it on your own Cloudflare account:

1. Sign in with Wrangler: `pnpm exec wrangler login`.
2. Make the database and the bucket, and put the database's id that Wrangler prints into `wrangler.jsonc`, as its `database_id`:

   ```sh
   pnpm exec wrangler d1 create the-pinies
   pnpm exec wrangler r2 bucket create the-pinies-media
   ```

3. Build and deploy: `pnpm run deploy`, which runs `astro build` and then `wrangler deploy`.

Then open `/_emdash/admin` on the deployed site to set it up. Cloudflare's [Astro guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) and Wrangler's [commands](https://developers.cloudflare.com/workers/wrangler/commands/) say more.

## Its look

Astro with Tailwind CSS 4. Every colour, face, size, corner and width is a token in `src/styles/theme.css`, the one file to edit to retheme the site; `src/styles/global.css` holds the dark variant, which follows the footer's theme switcher and otherwise the system, and the few shared patterns. Motion is mild and stops under reduced motion.

## Photos and video

The site uses no stock photos or video:

- No photos: an illustration drawn in the page, and the Pinies' faces.
- The work's pictures are each site's own preview, kept in its own repository as `.piny/preview.webp`: [Saltwater](https://github.com/pinylabs/saltwater) and [Brew Guide](https://github.com/pinylabs/brew-guide). The seed brings each into the site's media library from there, so an editor can replace it in the admin or in place.

## The Pinies

The site is the studio of the five Pinies, each with one job: Sara the Designer, with the pencil, draws the look; Kai the Developer, with the laptop, builds it; Lee, with the magnifying glass, checks it; Mia the Reviewer, with the lightbulb, reviews it; and Your Innie, with the golden key, stands in for the person. The home's hero lines them up in that order with Your Innie, a little larger, in the middle, each wearing its name, and its "How we work" tiles give each one's job. `src/components/PinyFace.astro` draws one of them by name and `src/components/PiniesFaces.astro` the row of all five.

Every footer shows that row beside "Made by the Pinies in Piny Studio, on EmDash.", which links Piny Studio with its mark and [EmDash](https://emdashcms.com/) with EmDash's mark (`src/components/EmDashMark.astro`, the `LogoIcon` of `@emdash-cms/admin` 1.4.0, MIT, Copyright 2026 Cloudflare Inc.).

## Licence

MIT. Built on EmDash's `portfolio-cloudflare` template, MIT, Copyright 2026 Cloudflare Inc.; its notice is kept in [LICENSE](LICENSE). Made by the Pinies in [Piny](https://piny.studio/). The Piny Studio mark in `public/brand` is Piny's and is not covered by this template's MIT licence.

The fonts, Fredoka and Nunito, come from their Fontsource packages, installed from the lockfile, and Astro serves them from the site itself: no font service is asked. Each is under the SIL Open Font License 1.1, which its package holds.
