# Macharla Vimjam: portfolio

Source of my portfolio site. Built with Next.js, React, TypeScript and Tailwind CSS. Every page is static except the contact form's API route.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run build` then `npm start` | Production build, served locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run test:e2e` | Browser tests of the production build in Edge or Chrome, on three screen sizes and both themes. Build first |
| `npm run test:site` | Checks a running copy: links, anchors, resume, metadata, 404. Add `-- http://localhost:3000 --external` to request outside links too |

The browser tests take about three minutes. To run one screen size, or several side by side, give each its own port:

```bash
E2E_PORT=3117 npx playwright test --project=tablet --trace off --output=test-results/tablet
```

## Update the content

All text lives in `content/`. No component has to change.

| To change | Edit |
| --- | --- |
| Name, introduction, contact details, education | `content/site.ts` |
| Jobs | `content/experience.ts`, logos in `content/logos/` |
| Skills | `content/skills.ts` |
| The interactive diagram in the skills section | `content/architecture.ts` |
| Technology logos under the introduction | `content/technologies.ts`, files in `public/tech/` |
| Projects | `content/projects/` |
| Resume PDF | `public/resume/Macharla-Vimjam-Resume.pdf` |

**Resume.** Replace the PDF and keep the file name. If the new resume changes a job or a skill, update the matching content file as well.

**Skills.** Skills from the resume are plain strings. A skill that comes only from a project is written as `{ name: 'Qdrant', project: 'oncointake-ai', note: '…' }`. It links to that case study and shows the note in a tooltip.

**Add a project.**

1. Put a screenshot in `content/projects/images/`.
2. Copy an existing file in `content/projects/` and fill it in. `types.ts` describes each field, and TypeScript reports anything missing.
3. Add it to the list in `content/projects/index.ts`. The order there is the order on the site.

The home page, case-study page, sitemap and link previews update from that list.

**Citations.** In case-study text, `[^path/to/file]` becomes a numbered link to that file in the project's repository, at the commit set in `commit`. After changing `commit`, run `npm run test:site -- http://localhost:3000 --external` to find files that have moved.

**Diagrams.** `architecture.diagram` lists the parts of a system with their column and row, and the arrows between them. Connected parts must share a row or a column.

**Recordings.** `walkthrough` needs `<slug>.mp4` and `<slug>.vtt` in `public/walkthroughs/`, in 16:10, and one frame of it as `poster` in `content/projects/images/`. [docs/live-demos.md](docs/live-demos.md) says how they are made.

**Live demos.** Fill in `liveDemo` only after the public address has been checked. See [docs/live-demos.md](docs/live-demos.md).

**Logo.** Drawn in `components/mark.tsx` and `app/icon.svg`. `node scripts/build-brand.mjs` renders the social preview and the home-screen icon from it. [docs/brand/README.md](docs/brand/README.md) has the concepts and the sources of the company logos.

**Motion.** Timings and entrances are in `app/globals.css`. Give an element `data-reveal="up"` (or `left`, `right`, `group`) and it plays when it scrolls into view. Everything is visible without JavaScript and still with reduced motion.

**Social preview.** `app/opengraph-image.png` (1200 × 630) is the image shown when the home page is shared. Case studies use their first screenshot.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. The default settings are correct.
3. Deploy.

Environment variables are optional. See `.env.example`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, such as `https://example.com`. Without it the Vercel production domain is used |
| `RESEND_API_KEY` | Lets the contact form send email through [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | Where messages go. Defaults to the address in `content/site.ts` |
| `CONTACT_FROM_EMAIL` | Sender address, on a domain verified in Resend |

Redeploy after changing any of them, because the pages are built ahead of time.

### Contact form

Without `RESEND_API_KEY`, the form opens the visitor's email app with the message filled in. With the key, it sends directly. Until a domain is verified, Resend delivers only to the email address of your own Resend account, so sign up with the address that should receive the messages.

The form has a hidden field against simple bots and rejects requests from other sites. It accepts five messages in ten minutes from one address. Each running server counts for itself, so for an exact limit add a rate-limit rule for `/api/contact` in the Vercel Firewall.

### Custom domain

1. In the Vercel project, open **Settings > Domains** and add the domain.
2. Create the DNS records Vercel shows at your domain registrar.
3. Set `NEXT_PUBLIC_SITE_URL` to the new address and redeploy, so that the sitemap and link previews use it.

## Structure

```
app/          pages, API route, sitemap, robots, icons
components/   reusable interface parts
content/      all text, project data and screenshots
docs/         live demo plan and status
lib/          citations, contact form rules, site address
public/       resume PDF, logos, recordings
scripts/      site checker, recorder
tests/        browser tests
```

Colors and type sizes are defined in `app/globals.css`. The fonts, Geist Sans and Geist Mono, are loaded in `app/layout.tsx`.

Technology logos are from [Devicon](https://devicon.dev) (MIT) and [Simple Icons](https://simpleicons.org) (CC0). They belong to their owners and only name the tools I use.
