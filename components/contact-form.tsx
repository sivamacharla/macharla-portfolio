'use client';

import { Check } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { validateContact, LIMITS, type ContactErrors, type ContactMessage } from '@/lib/contact';

type Status = 'idle' | 'sending' | 'sent' | 'opened' | 'failed';

const mailto = (to: string, { name, email, message }: ContactMessage) =>
  `mailto:${to}?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;

/** With `canSend` the message goes through /api/contact. Otherwise it opens in the visitor's email app. */
export function ContactForm({ to, canSend }: { to: string; canSend: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draft, setDraft] = useState<ContactMessage | null>(null);
  const [reason, setReason] = useState<string>();
  const form = useRef<HTMLFormElement>(null);

  function showErrors(next: ContactErrors) {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const input = Object.fromEntries(new FormData(event.currentTarget));
    const { data, errors: found } = validateContact(input);
    showErrors(found);
    if (Object.keys(found).length) return setStatus('idle');
    setDraft(data);
    if (!canSend) {
      window.location.href = mailto(to, data);
      return setStatus('opened');
    }
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, website: input.website }) });
      if (response.ok) {
        form.current?.reset();
        return setStatus('sent');
      }
      const body = (await response.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (body.errors) {
        showErrors(body.errors);
        return setStatus('idle');
      }
      setReason(response.status === 429 ? body.error : undefined);
      setStatus('failed');
    } catch {
      setStatus('failed');
    }
  }

  const field = (name: keyof ContactMessage) => ({
    id: `contact-${name}`,
    name,
    required: true,
    maxLength: LIMITS[name],
    className: 'field',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });
  const error = (name: keyof ContactMessage) => (errors[name] ? <p id={`contact-${name}-error`} className="mt-1 text-sm text-accent">{errors[name]}</p> : null);

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid max-w-xl gap-5">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block font-medium">Your name</label>
        <input {...field('name')} type="text" autoComplete="name" />
        {error('name')}
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block font-medium">Your email</label>
        <input {...field('email')} type="email" autoComplete="email" />
        {error('email')}
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block font-medium">Message</label>
        <textarea {...field('message')} rows={6} />
        {error('message')}
      </div>
      <div hidden>
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <button type="submit" disabled={status === 'sending'} className="button button-solid cursor-pointer">
          {canSend ? (status === 'sending' ? 'Sending…' : 'Send message') : 'Open in your email app'}
        </button>
        <p role="status" className="status mt-3 min-h-6">
          {status === 'sent' ? <span className="flex items-center gap-2"><Check className="size-4 text-accent" aria-hidden="true" />Message sent. I will reply by email.</span> : null}
          {status === 'opened' ? <span className="block">Your email app should have opened with the message. If it did not, write to {to}.</span> : null}
          {status === 'failed' && draft ? (
            <span className="block">The message was not sent. {reason ?? 'Try again'}{reason ? ' You can also' : ', or'} <a className="link" href={mailto(to, draft)}>send it from your email app</a>.</span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
