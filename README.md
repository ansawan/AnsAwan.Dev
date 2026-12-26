# AnsAwan.dev

Personal portfolio for **Ans Awan | Agentic AI Engineer**.
Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

**All text lives in [`src/data/content.ts`](src/data/content.ts)**: every page pulls from it, so you never need to touch layout code. Search the file for `TODO` to find every placeholder.

| What | Where in `content.ts` |
|---|---|
| Profile photo | put `profile.jpg` in `public/images/`, set `profile.photo: "/images/profile.jpg"` |
| Hero stats / impact counters | `heroStats`, `impactMetrics`: set `placeholder: false` once the numbers are real (removes the "Placeholder figures" note) |
| Manifesto, highlight banners, "What I Do" tabs | `manifesto`, `highlights`, `whatIDo` (add `image` to a tab to replace its flow diagram) |
| Projects | `projects`: add a new object for a 10th project; set `image`, `videoUrl`, `demoUrl`, `githubUrl`, and `concept: false` when finalized |
| Services, FAQ | `services.packages` (what's included + timelines), `faq` |
| Certifications | `credentials` (remove `placeholder: true` once filled in) |
| Testimonials | `testimonials` (swap in real client quotes as you get them) |
| Email / LinkedIn / GitHub | `profile.email`, `socials` |
| "Book a Call" target | `site.bookingUrl` (e.g. your Calendly link) |
| Contact form | `site.formEndpoint` is `/send.php` (emails `info@ansawan.dev` on PHP hosting; recipient set at the top of `public/send.php`). It doesn't run under `npm run dev`. Dropdown options live in `contact` |

Words wrapped in `*asterisks*` in headings render in the red accent colour. Tool logos are matched by name in [`src/lib/brand-icons.tsx`](src/lib/brand-icons.tsx); unknown tools get a letter badge.

## Pages

`/` · `/about` · `/projects` · `/projects/[slug]` · `/services` · `/contact`, each with its own title, description, canonical URL and Open Graph image.

## Deploy to Hostinger (Premium / PHP hosting)

The site is exported as plain static files, so it runs on any PHP/HTML host.

1. `npm run build` → writes the full site to `out/` (a post-build step, `scripts/flatten-rsc.mjs`, fixes page-to-page navigation files for static hosts).
2. Zip the **contents** of `out/` (not the folder itself), including the hidden `.htaccess`. On Windows use `tar -a -cf site.zip -C out <every item in out>`, not "Send to → Compressed folder", which writes backslash paths that break on Linux hosts.
3. hPanel → **Files → File Manager → public_html**: delete the default `default.php`, upload the zip, then right-click → **Extract** into `public_html`.
4. hPanel → **Emails**: create the mailbox `info@ansawan.dev`. The contact form (`public/send.php`) sends every enquiry to it, so it must exist.
5. hPanel → **Security → SSL**: make sure SSL is active (`.dev` domains only work over HTTPS). `.htaccess` forces HTTPS and redirects `www` → `ansawan.dev`.
6. Test: submit the form on the live site and check the `info@ansawan.dev` inbox (also the spam folder the first time).

To update the site later, rebuild and re-upload the same way.

SEO is built in: metadata, Open Graph image (`public/og-image.png`), favicon and logo files (`public/logo/`), web manifest (`src/app/manifest.ts`), `sitemap.xml`, `robots.txt`, and Person JSON-LD.
