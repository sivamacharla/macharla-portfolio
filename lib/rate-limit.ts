/**
 * Counts requests per visitor in this server's memory. On Vercel each running instance counts for
 * itself, so this slows down abuse but is not an exact limit. README, "Contact form", says how to add one.
 */
export function rateLimiter({ max, windowMs, remember = 1000 }: { max: number; windowMs: number; remember?: number }) {
  const visits = new Map<string, number[]>();
  return (visitor: string, now = Date.now()): boolean => {
    const recent = (visits.get(visitor) ?? []).filter((time) => now - time < windowMs);
    const allowed = recent.length < max;
    if (allowed) recent.push(now);
    // Deleting first moves the visitor to the end, so the ones seen longest ago are forgotten first.
    visits.delete(visitor);
    visits.set(visitor, recent);
    if (visits.size > remember) visits.delete(visits.keys().next().value!);
    return allowed;
  };
}
