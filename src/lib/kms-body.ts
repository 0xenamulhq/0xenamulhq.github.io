// Reads numbered or bulleted lists under a "## Heading" in a topic's Markdown body.
export function listUnder(body: string, heading: string): string[] {
  const lines = body.split('\n');
  const start = lines.findIndex((l) => new RegExp(`^##\\s+${heading}\\s*$`).test(l));
  if (start < 0) return [];
  const out: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line)) break;
    const m = line.match(/^\s*(?:\d+\.|-)\s+(.+?)\s*$/);
    if (m) out.push(m[1].replace(/`/g, ''));
  }
  return out;
}
