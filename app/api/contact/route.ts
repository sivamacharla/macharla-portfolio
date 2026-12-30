import { site } from '@/content/site';
import { validateContact } from '@/lib/contact';
import { rateLimiter } from '@/lib/rate-limit';

const fail = (status: number, error: string, extra?: object) => Response.json({ error, ...extra }, { status });

const allow = rateLimiter({ max: 5, windowMs: 10 * 60_000 });

/** Sends the contact form through Resend. Without RESEND_API_KEY the form never calls this route. */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return fail(503, 'This form is not set up to send email.');

  // Browsers always send Origin on a cross-site POST, so other sites cannot use the form.
  const origin = request.headers.get('origin');
  if (origin && URL.parse(origin)?.host !== request.headers.get('host')) return fail(403, 'Request blocked.');

  const raw = await request.text();
  if (raw.length > 20_000) return fail(413, 'The message is too long.');
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, 'The request was not valid.');
  }
  if (!body || typeof body !== 'object') return fail(400, 'The request was not valid.');
  const input = body as Record<string, unknown>;

  // Hidden field that people never see. Report success so a bot learns nothing.
  if (input.website) return Response.json({ ok: true });

  const { data, errors } = validateContact(input);
  if (Object.keys(errors).length) return fail(400, 'Check the marked fields.', { errors });

  // Vercel sets this header itself, so a visitor cannot choose the address.
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!allow(visitor)) return fail(429, 'Too many messages. Try again in a few minutes.');

  try {
    const response = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: data.email,
        subject: `Portfolio message from ${data.name}`,
        text: `${data.message}\n\n${data.name}\n${data.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error('Contact email was rejected with status', response.status);
      return fail(502, 'The message could not be sent.');
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Contact email failed:', error instanceof Error ? error.name : 'unknown error');
    return fail(502, 'The message could not be sent.');
  }
}
