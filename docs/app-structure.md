## Structure

- `src/theme.ts` - brand palette (grape, magenta, sun, rose, sky) as Chakra tokens
- `src/router.tsx` - routes: `/`, `/features`, `/about`, `/follow-us`, `/welcome`, and a catch-all 404
- `src/components/` - layout (header, footer), sign-up card and confirmation modal, login dialog, testimonials
- `src/pages/` - one file per page
- `src/data/content.ts` - all marketing copy, testimonials, and social links in one place

Sign-up and login are front-end only (no backend). When deploying as a static site, configure the host
to rewrite unknown paths to `index.html` so client-side routes and the 404 page work.
