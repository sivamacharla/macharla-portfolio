import { expect, test } from '@playwright/test';
import { projects } from './projects';

test('the sections come in the intended order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Hey, I’m Macharla/);
  expect(await page.getByRole('heading', { level: 2 }).allTextContents()).toEqual(['What I work with', 'Featured projects', 'Experience', 'Technical skills', 'Education', 'Contact']);
});

test('a technology shows where it was used', async ({ page }) => {
  await page.goto('/');
  const kafka = page.getByRole('button', { name: 'Kafka' });
  await kafka.click();
  await expect(kafka).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('At work: Worldpay, mTouch Labs')).toBeVisible();
  const height = () => page.locator('[aria-live=polite]').first().evaluate((e) => e.getBoundingClientRect().height);
  const before = await height();
  await page.getByRole('button', { name: 'LangGraph' }).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('link', { name: 'LLM Agent with Secured Tool Gateway' }).first().click();
  await expect(page).toHaveURL(/llm-agent-tool-gateway/);
  expect(before).toBeGreaterThan(0);
});

test('every technology logo loads', async ({ page, request }) => {
  await page.goto('/');
  const files = await page.locator('.tech').evaluateAll((all) => all.map((b) => b.querySelector('img')?.getAttribute('src') ?? getComputedStyle(b.querySelector('.tech-tint')!).maskImage.replace(/^url\("?|"?\)$/g, '')));
  expect(files.length).toBe(16);
  for (const file of files) expect((await request.get(file)).status(), file).toBe(200);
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
