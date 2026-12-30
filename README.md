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
| `npm run test:site` | Checks a running copy: links, anchors, resume, metadata, 404. Add `-- http://localhost:3000 --external` to request outside links too |

## Update the content

All text lives in `content/`. No component has to change.

| To change | Edit |
| --- | --- |
| Name, introduction, About text, contact details, education | `content/site.ts` |
| Jobs | `content/experience.ts` |
| Skills | `content/skills.ts` |
| Projects | `content/projects/` |
| Resume PDF | `public/resume/Macharla-Vimjam-Resume.pdf` |

**Resume.** Replace the PDF and keep the file name. If the new resume changes a job or a skill, update the matching content file as well.

**Skills.** Skills from the resume are plain strings. A skill that comes only from a project is written as `{ name: 'Qdrant', project: 'oncointake-ai' }` and links to that case study.

**Add a project.**

1. Put a screenshot in `content/projects/images/`.
2. Copy an existing file in `content/projects/` and fill it in. `types.ts` describes each field, and TypeScript reports anything missing.
3. Add it to the list in `content/projects/index.ts`. The order there is the order on the site, and the first project gets the large slot.

The home page, case-study page, sitemap and link previews update from that list.

**Citations.** In case-study text, `[^path/to/file]` becomes a numbered link to that file in the project's repository, at the commit set in `commit`. After changing `commit`, run `npm run test:site -- http://localhost:3000 --external` to find files that have moved.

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

The form has a hidden field against simple bots and rejects requests from other sites. It has no rate limit. If it attracts spam, add a rate-limit rule for `/api/contact` in the Vercel Firewall.

### Custom domain

1. In the Vercel project, open **Settings > Domains** and add the domain.
2. Create the DNS records Vercel shows at your domain registrar.
3. Set `NEXT_PUBLIC_SITE_URL` to the new address and redeploy, so that the sitemap and link previews use it.

## Structure

```
app/          pages, API route, sitemap, robots, icons
components/   reusable interface parts
content/      all text, project data and screenshots
lib/          citations, contact form rules, site address
public/       resume PDF
scripts/      site checker
```

Colours and type are defined at the top of `app/globals.css`.
