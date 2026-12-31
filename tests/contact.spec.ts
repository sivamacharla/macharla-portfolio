import { expect, test } from '@playwright/test';

/** The stand-in for the mail service, one port above the site. */
const mail = `http://127.0.0.1:${Number(process.env.E2E_PORT ?? 3107) + 1}`;
const message = { name: 'Test Person', email: 'person@example.com', message: 'Hello from the test.' };

test('the form explains what is missing', async ({ page }) => {
  await page.goto('/#contact');
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Your email').fill('not an address');
  await page.locator('form button[type=submit]').click();
  await expect(page.getByText('Enter an email address like')).toBeVisible();
  await expect(page.getByLabel('Your email')).toBeFocused();
  await expect(page.getByText('Write a message.')).toBeVisible();
});

test('the API sends, refuses and limits', async ({ request }, info) => {
  // One browser size is enough, and the limit is counted per address.
  test.skip(info.project.name !== 'desktop');
  // The server remembers visitors between runs, so each run brings its own.
  const run = crypto.randomUUID();
  const post = (data: unknown, visitor: string, headers = {}) => request.post('/api/contact', { data, headers: { 'x-forwarded-for': `${run}-${visitor}`, ...headers } });

  expect((await post(message, 'a')).status()).toBe(200);
  expect((await (await request.get(mail)).json()).reply_to).toBe('person@example.com');
  expect((await post({ ...message, email: 'x' }, 'a')).status()).toBe(400);
  expect((await post({ ...message, message: 'x'.repeat(30_000) }, 'a')).status()).toBe(413);
  expect((await post(message, 'a', { origin: 'https://elsewhere.example' })).status()).toBe(403);
  expect((await post({ ...message, message: 'please refuse this' }, 'a')).status()).toBe(502);

  // A bot fills in the hidden field. It is told that all is well, and nothing is sent.
  expect((await post({ ...message, name: 'Bot', website: 'spam.example' }, 'b')).status()).toBe(200);
  expect((await (await request.get(mail)).json()).subject).not.toContain('Bot');

  const answers = [];
  for (let i = 0; i < 7; i++) answers.push((await post(message, 'c')).status());
  expect(answers).toEqual([200, 200, 200, 200, 200, 429, 429]);
  expect((await post(message, 'd')).status()).toBe(200);
});
