import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { projects } from './projects';

const pages = ['/', '/resume', '/no-such-page', ...projects.map((p) => `/projects/${p}`)];

for (const colorScheme of ['light', 'dark'] as const) {
  for (const path of pages) {
    test(`${path} is accessible, fits the screen and logs no errors, ${colorScheme}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      page.on('pageerror', (error) => errors.push(error.message));
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).exclude('iframe').analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
      // The browser itself logs the 404 of the missing page.
      expect(errors.filter((e) => !(path === '/no-such-page' && e.includes('404')))).toEqual([]);
    });
  }
}

test('case studies have every section, and citations lead to their source', async ({ page }) => {
  for (const slug of projects) {
    await page.goto(`/projects/${slug}`);
    const headings = await page.getByRole('heading', { level: 2 }).allTextContents();
    for (const title of ['In 30 seconds', 'Overview', 'The problem', 'Architecture', 'What I built', 'Hard parts', 'Security and reliability', 'Testing and evaluation', 'Deployment', 'Where it falls short', 'Technologies', 'Sources']) expect(headings).toContain(title);
    await expect(page.getByRole('img', { name: /API|agent|Records/ }).first()).toBeAttached();
    const citation = page.locator('sup a').first();
    const target = await citation.getAttribute('href');
    await citation.click();
    await expect(page.locator(target!)).toBeInViewport();
    await expect(page.locator(`${target} a`)).toHaveAttribute('href', /github\.com\/sivamacharla\/.+\/blob\/[0-9a-f]{40}\//);
  }
});
