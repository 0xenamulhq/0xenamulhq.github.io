/**
 * Only allow http(s) links and site-relative paths.
 * Anything else (javascript:, data:, vbscript:, file:) becomes "#".
 * Use this for every href that comes from data files or fetched feeds.
 */
export function safeUrl(value: string | undefined | null): string {
  if (!value) return '#';
  try {
    const parsed = new URL(value, 'https://placeholder.invalid');
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return value;
  } catch {
    /* fall through */
  }
  return '#';
}

export const isExternal = (href: string): boolean => /^https?:\/\//i.test(href);
