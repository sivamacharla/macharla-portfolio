/** Contact form rules, shared by the browser and the API route. */
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

export const LIMITS = { name: 100, email: 200, message: 5000 } as const;

export function validateContact(input: Record<string, unknown>): { data: ContactMessage; errors: ContactErrors } {
  const read = (key: keyof ContactMessage) => (typeof input[key] === 'string' ? input[key].trim() : '');
  const data = { name: read('name'), email: read('email'), message: read('message') };
  const errors: ContactErrors = {};
  if (!data.name) errors.name = 'Enter your name.';
  else if (data.name.length > LIMITS.name || /[\r\n]/.test(data.name)) errors.name = `Use one line of up to ${LIMITS.name} characters.`;
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email) || data.email.length > LIMITS.email) errors.email = 'Enter an email address like name@example.com.';
  if (!data.message) errors.message = 'Write a message.';
  else if (data.message.length > LIMITS.message) errors.message = `Keep the message under ${LIMITS.message.toLocaleString('en-US')} characters.`;
  return { data, errors };
}
