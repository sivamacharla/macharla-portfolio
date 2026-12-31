import { expect, test } from '@playwright/test';
import { projects } from './projects';

test('the sections come in the intended order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Macharla Vimjam');
  expect(await page.getByRole('heading', { level: 2 }).allTextContents()).toEqual(['Technologies I work with', 'Featured projects', 'Experience', 'Technical skills', 'Education', 'Contact']);
});

test('the technologies are plain logos with names', async ({ page, request }) => {
  await page.goto('/');
  const section = page.getByRole('region', { name: 'Technologies I work with' });
  const items = section.getByRole('listitem');
  await expect(items).toHaveCount(17);
  await expect(section.locator('a, button, [tabindex]')).toHaveCount(0);
  const logos = await items.evaluateAll((all) =>
    all.map((item) => {
      const logo = item.firstElementChild!;
      const { width, height } = logo.getBoundingClientRect();
      const file = logo.getAttribute('src') ?? getComputedStyle(logo).maskImage.replace(/^url\("?|"?\)$/g, '');
      return { file, size: `${Math.round(width)}x${Math.round(height)}`, clipped: item.scrollWidth > item.clientWidth, height: Math.round(item.getBoundingClientRect().height) };
    }),
  );
  expect(new Set(logos.map((l) => l.file)).size).toBe(17);
  expect(new Set(logos.map((l) => l.size))).toEqual(new Set(['28x28']));
  expect(logos.filter((l) => l.clipped)).toEqual([]);
  // Equal heights mean that every name fits on one line.
  expect(new Set(logos.map((l) => l.height)).size).toBe(1);
  for (const { file } of logos) expect((await request.get(file)).status(), file).toBe(200);
});

test('the typefaces are Instrument Sans and Geist Mono', async ({ page }) => {
  for (const path of ['/', '/resume', '/projects/llm-agent-tool-gateway', '/no-such-page']) {
    await page.goto(path);
    // The files inside a video are never drawn and have no font.
    const families = await page.evaluate(() => [...new Set([...document.querySelectorAll('body *:not(video *)')].map((e) => getComputedStyle(e).fontFamily.split(',')[0]!.replaceAll('"', '')))]);
    expect(families.filter((f) => !/^(Instrument Sans|Geist Mono)$/.test(f))).toEqual([]);
    expect(await page.evaluate(() => document.fonts.ready.then(() => document.fonts.check('16px "Instrument Sans"')))).toBe(true);
  }
});

for (const slug of projects) {
  test(`the recording of ${slug} plays on screen, pauses off screen, and obeys its buttons`, async ({ page, request }) => {
    await page.goto('/');
    const article = page.locator('article', { has: page.locator(`h3 a[href="/projects/${slug}"]`) });
    const video = article.locator('video');
    const paused = () => video.evaluate((v: HTMLVideoElement) => v.paused);
    const time = () => video.evaluate((v: HTMLVideoElement) => v.currentTime);
    const center = () => video.evaluate((v) => v.scrollIntoView({ block: 'center', behavior: 'instant' }));
    expect(await paused()).toBe(true);
    await center();
    await expect.poll(time, { timeout: 15_000 }).toBeGreaterThan(0.2);
    const seconds = Number(/walkthrough, (\d+) s/.exec((await article.locator('figcaption').textContent())!)![1]);
    expect(Math.abs((await video.evaluate((v: HTMLVideoElement) => v.duration)) - seconds)).toBeLessThan(1.5);

    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect.poll(paused).toBe(true);
    await center();
    await expect.poll(paused).toBe(false);

    // Pausing by hand lasts, also after scrolling away and back.
    await article.getByRole('button', { name: /^Pause/ }).click();
    await expect.poll(paused).toBe(true);
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await center();
    await page.waitForTimeout(500);
    expect(await paused()).toBe(true);
    await article.getByRole('button', { name: /^Play/ }).click();
    await expect.poll(paused).toBe(false);

    const captions = await (await request.get(`/walkthroughs/${slug}.vtt`)).text();
    expect(captions).toMatch(/^WEBVTT/);
    expect(captions.match(/-->/g)!.length).toBeGreaterThan(3);
  });
}

test('recordings wait for the button with reduced motion, and open in full screen', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const video = page.locator('.feature video').first();
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused && v.currentTime === 0)).toBe(true);
  if (info.project.name !== 'desktop') return;
  await page.getByRole('button', { name: /in full screen$/ }).first().click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => document.fullscreenElement === v && v.controls)).toBe(true);
});

test('a recording that cannot be loaded says so', async ({ page }) => {
  await page.route('**/walkthroughs/*.mp4', (route) => route.abort());
  await page.goto('/');
  await page.locator('.feature video').first().scrollIntoViewIfNeeded();
  await expect(page.getByText('The recording could not be loaded.').first()).toBeVisible();
});

test('the projects alternate sides, in equal frames and columns', async ({ page }, info) => {
  await page.goto('/');
  const rows = await page.locator('.feature').evaluateAll((all) =>
    all.map((row) => {
      const box = (selector: string) => row.querySelector(selector)!.getBoundingClientRect();
      const [frame, title, media, details] = ['.video-frame', '.feature-title', '.feature-media', '.feature-details'].map(box);
      return { left: frame!.left, width: Math.round(frame!.width), ratio: frame!.width / frame!.height, titleLeft: title!.left, titleTop: title!.top, titleWidth: Math.round(title!.width), mediaTop: media!.top, detailsTop: details!.top, offCenter: Math.abs((title!.top + details!.bottom) / 2 - (media!.top + media!.bottom) / 2) };
    }),
  );
  expect(rows).toHaveLength(4);
  expect(new Set(rows.map((r) => r.width)).size).toBe(1);
  for (const row of rows) expect(row.ratio).toBeCloseTo(1.6, 1);
  if (info.project.name === 'desktop') {
    expect(rows.map((r) => (r.titleLeft < r.left ? 'text first' : 'video first'))).toEqual(['text first', 'video first', 'text first', 'video first']);
    for (const row of rows) {
      expect(Math.abs(row.titleWidth - row.width)).toBeLessThanOrEqual(1);
      expect(row.offCenter).toBeLessThan(2);
    }
  } else for (const row of rows) expect(row.titleTop < row.mediaTop && row.mediaTop < row.detailsTop).toBe(true);
});

test('the contact links lead to the right places, and the address can be copied', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const contact = page.getByRole('region', { name: 'Contact' });
  const targets = await contact.locator('.contact-link').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
  expect(targets).toEqual(['mailto:vimjamsivamacharla@gmail.com', 'https://www.linkedin.com/in/macharla-vimjam-284a1b312/', 'https://github.com/sivamacharla', '/resume']);
  await contact.getByRole('button', { name: 'Copy the email address' }).click();
  await expect(contact.getByText('Copied')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('vimjamsivamacharla@gmail.com');
});

test('experience opens with the keyboard', async ({ page }) => {
  await page.goto('/');
  const summary = page.getByText('More about my work at Worldpay');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('LangGraph agent workflows that call only approved')).toBeVisible();
});

test('the theme is remembered', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const light = await background();
  await page.getByRole('button', { name: /light and dark/ }).click();
  await expect.poll(background).not.toBe(light);
  const dark = await background();
  await page.reload();
  expect(await background()).toBe(dark);
});

test('the resume downloads', async ({ page }) => {
  await page.goto('/');
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('link', { name: 'Download resume' }).click()]);
  expect(download.suggestedFilename()).toBe('Macharla-Vimjam-Resume.pdf');
});

test('the navigation works', async ({ page }, info) => {
  await page.goto('/resume');
  const menu = page.getByRole('button', { name: 'Menu' });
  const projectsLink = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Projects' });
  if (info.project.name === 'desktop') await expect(menu).toBeHidden();
  else {
    await expect(projectsLink).toBeHidden();
    await menu.click();
    await expect(projectsLink).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(projectsLink).toBeHidden();
    await menu.click();
  }
  await projectsLink.click();
  await expect(page.getByRole('heading', { name: 'Featured projects' })).toBeInViewport();
});

test('the bar becomes a capsule while scrolling, and a bar again at the top', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('.nav-bar');
  const width = async () => (await bar.boundingBox())!.width;
  const full = await width();
  const to = (top: number) => page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top);
  const floating = page.locator('.site-header[data-floating]');
  await to(80);
  await expect(floating).toHaveCount(0);
  await to(140);
  await expect(floating).toHaveCount(1);
  await expect.poll(async () => Math.round((await bar.boundingBox())!.y)).toBe(12);
  await expect.poll(width).toBeLessThan(full - 20);
  // Between the two thresholds nothing changes, so it cannot flicker.
  await to(80);
  await expect(floating).toHaveCount(1);
  await to(0);
  await expect(floating).toHaveCount(0);
  await expect.poll(width).toBe(full);
});

test('the navigation marks the section being read and never covers its heading', async ({ page }, info) => {
  await page.goto('/');
  for (const id of ['projects', 'experience', 'skills', 'education', 'contact']) {
    await page.evaluate((hash) => { document.documentElement.style.scrollBehavior = 'auto'; location.hash = hash; }, id);
    await expect(page.locator(`.nav-panel a[href="/#${id}"]`)).toHaveAttribute('aria-current', 'location');
    await expect(page.locator('.nav-panel [aria-current]')).toHaveCount(1);
    if (info.project.name === 'desktop') await expect(page.locator(`.nav-link[href="/#${id}"]`)).toHaveAttribute('aria-current', 'location');
    const heading = (await page.locator(`#${id}-title`).boundingBox())!;
    const bar = (await page.locator('.nav-bar').boundingBox())!;
    expect(heading.y, id).toBeGreaterThan(bar.y + bar.height);
  }
});

test('sections appear while scrolling, and are simply there without motion or script', async ({ page, browser, baseURL }) => {
  await page.goto('/');
  const armed = page.locator('[data-armed]');
  await expect.poll(() => armed.count()).toBeGreaterThan(5);
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(armed).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('.site-header')).toBeVisible();
  await expect(armed).toHaveCount(0);

  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const plain = await context.newPage();
  await plain.goto('/');
  await expect(plain.getByText('Master of Science in Computer Science')).toHaveCSS('opacity', '1');
  await expect(plain.locator('[data-armed]')).toHaveCount(0);
  await context.close();
});

test('the architecture shows the chosen layer, with the keyboard too', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Agent orchestration' }).first()).toBeVisible();
  await page.getByRole('radio', { name: 'Agent orchestration' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Retrieval and tools' })).toBeChecked();
  const panel = page.getByRole('region', { name: 'Retrieval and tools' });
  await expect(panel).toBeVisible();
  await expect(page.locator('.flow-panel:visible')).toHaveCount(1);
  await expect(panel.getByRole('link')).toHaveCount(2);
});

test('company and university logos load, on white in both themes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  for (const name of ['Worldpay', 'Bluepine Software', 'mTouch Labs', 'Kent State University']) {
    const logo = page.getByRole('img', { name: `${name} logo` });
    await logo.scrollIntoViewIfNeeded();
    await expect.poll(() => logo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    const box = (await logo.boundingBox())!;
    const natural = await logo.evaluate((i: HTMLImageElement) => Number(i.getAttribute('width')) / Number(i.getAttribute('height')));
    expect(Math.abs(box.width / box.height / natural - 1), name).toBeLessThan(0.03);
    await expect(logo.locator('..')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  }
});

test('no home address in the pages or their metadata', async ({ request }) => {
  for (const path of ['/', '/resume', ...projects.map((p) => `/projects/${p}`)]) expect(await (await request.get(path)).text(), path).not.toMatch(/Ohio|Kent, O|addressLocality/);
});

test('the skip link leads to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});
