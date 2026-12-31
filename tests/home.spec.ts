import { expect, test } from '@playwright/test';
import { projects } from './projects';

test('the sections come in the intended order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Hey, I’m Macharla/);
  expect(await page.getByRole('heading', { level: 2 }).allTextContents()).toEqual(['What I work with', 'Featured projects', 'Experience', 'Technical skills', 'Education', 'Contact']);
});

test('the technologies are plain logos with names', async ({ page, request }) => {
  await page.goto('/');
  const section = page.getByRole('region', { name: 'What I work with' });
  const items = section.getByRole('listitem');
  await expect(items).toHaveCount(15);
  await expect(section.locator('a, button, [tabindex]')).toHaveCount(0);
  const logos = await items.evaluateAll((all) =>
    all.map((item) => {
      const logo = item.firstElementChild!;
      const { width, height } = logo.getBoundingClientRect();
      const file = logo.getAttribute('src') ?? getComputedStyle(logo).maskImage.replace(/^url\("?|"?\)$/g, '');
      return { file, size: `${width}x${height}`, clipped: item.scrollWidth > item.clientWidth, height: item.getBoundingClientRect().height };
    }),
  );
  expect(new Set(logos.map((l) => l.file)).size).toBe(15);
  expect(new Set(logos.map((l) => l.size))).toEqual(new Set(['32x32']));
  expect(logos.filter((l) => l.clipped)).toEqual([]);
  // Equal heights mean that every name fits on one line.
  expect(new Set(logos.map((l) => l.height)).size).toBe(1);
  for (const { file } of logos) expect((await request.get(file)).status(), file).toBe(200);
});

test('Geist is the only typeface', async ({ page }) => {
  for (const path of ['/', '/resume', '/projects/llm-agent-tool-gateway', '/no-such-page']) {
    await page.goto(path);
    const families = await page.evaluate(() => [...new Set([...document.querySelectorAll('body *')].map((e) => getComputedStyle(e).fontFamily.split(',')[0]!.replaceAll('"', '')))]);
    expect(families.filter((f) => !/^Geist( Mono)?$/.test(f))).toEqual([]);
    expect(await page.evaluate(() => document.fonts.ready.then(() => document.fonts.check('16px Geist')))).toBe(true);
  }
});

for (const slug of projects) {
  test(`the recording of ${slug} plays, with captions`, async ({ page, request }) => {
    await page.goto('/');
    const article = page.locator('article', { has: page.locator(`a[href="/projects/${slug}"]`) });
    const button = article.getByRole('button', { name: /^Watch/ });
    const seconds = Number(/(\d+) s/.exec((await button.getAttribute('aria-label'))!)![1]);
    await button.click();
    const video = article.locator('video');
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 15_000 }).toBeGreaterThan(0.2);
    expect(Math.abs((await video.evaluate((v: HTMLVideoElement) => v.duration)) - seconds)).toBeLessThan(1.5);
    const captions = await (await request.get(`/walkthroughs/${slug}.vtt`)).text();
    expect(captions).toMatch(/^WEBVTT/);
    expect(captions.match(/-->/g)!.length).toBeGreaterThan(3);
  });
}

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
  if (info.project.name === 'desktop') await expect(menu).toBeHidden();
  else {
    await menu.click();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page.getByRole('heading', { name: 'Featured projects' })).toBeInViewport();
});

test('the skip link leads to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});
