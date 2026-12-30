// Checks a running copy of the site: pages, links, anchors, resume, metadata and the 404 page.
//   npm run build && npm start        (first terminal)
//   npm run test:site                 (second terminal; pass another address as the first argument)
//   npm run test:site -- http://localhost:3000 --external    also requests every outside link
import { readdir, readFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const external = args.includes('--external');
const base = new URL(args.find((a) => !a.startsWith('--')) ?? 'http://localhost:3000').origin;
const problems = [];
const check = (ok, message) => ok || problems.push(message);
const get = (url, init) => fetch(url, { ...init, signal: AbortSignal.timeout(20_000) });

const pages = new Map();
const outside = new Set();
const queue = ['/'];
while (queue.length) {
  const path = queue.shift();
  if (pages.has(path)) continue;
  const response = await get(base + path);
  check(response.ok, `${path} answered ${response.status}`);
  const html = await response.text();
  pages.set(path, html);
  check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${path} should have exactly one h1`);
  for (const tag of ['<title>', 'name="description"', 'property="og:title"', 'property="og:image"', 'rel="canonical"']) check(html.includes(tag), `${path} has no ${tag}`);
  check(!/lorem ipsum|todo|placeholder text/i.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), `${path} contains placeholder text`);
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), base + path);
    if (!url.protocol.startsWith('http')) continue;
    if (url.origin !== base) outside.add(url.href);
    else if (!url.pathname.endsWith('.pdf')) queue.push(url.pathname);
  }
}

for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]*#[^"]+)"/g)) {
    const url = new URL(href, base + path);
    if (url.origin === base) check(pages.get(url.pathname)?.includes(`id="${url.hash.slice(1)}"`), `${path} links to missing ${url.pathname}${url.hash}`);
  }
}

const [file] = (await readdir('public/resume')).filter((name) => name.endsWith('.pdf'));
const resume = await get(`${base}/resume/${file}`);
check(resume.headers.get('content-type') === 'application/pdf', 'The resume is not served as a PDF');
check(Buffer.from(await resume.arrayBuffer()).equals(await readFile(`public/resume/${file}`)), 'The served resume differs from the file');
check(pages.get('/').includes(`href="/resume/${file}"`), 'The home page does not link to the resume file');

const sitemap = await (await get(`${base}/sitemap.xml`)).text();
for (const path of pages.keys()) check(sitemap.includes(`${path === '/' ? '' : path}</loc>`), `${path} is not in the sitemap`);
check((await (await get(`${base}/robots.txt`)).text()).includes('Sitemap:'), 'robots.txt does not name the sitemap');
check((await get(`${base}/no-such-page`)).status === 404, 'An unknown page should answer 404');
check((await get(`${base}/projects/no-such-project`)).status === 404, 'An unknown project should answer 404');

const person = JSON.parse(pages.get('/').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '{}');
check(person['@type'] === 'Person', 'The home page has no Person structured data');

if (external) {
  const list = [...outside];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (list.length) {
        const url = list.pop();
        // LinkedIn refuses automated requests, so that link has to be opened by hand.
        if (new URL(url).hostname === 'www.linkedin.com') {
          console.log(`Open by hand: ${url}`);
          continue;
        }
        const status = await get(url, { method: 'HEAD' }).then((r) => r.status, () => 'no answer');
        check(status === 200, `${url} answered ${status}`);
      }
    }),
  );
}

console.log(`${pages.size} pages, ${outside.size} outside links${external ? ' requested' : ' not requested (add --external)'}`);
if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join('\n'));
  process.exit(1);
}
console.log('No problems found');
