export default function extractLinkedInName(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/linkedin\.com\/in\/([^/?#]+)/i);
  if (!match) return null;

  const parts = match[1].split("-");
  // If last part looks like an ID (numbers/hex), drop it
  if (/^[0-9a-z]+$/i.test(parts[parts.length - 1]) && parts.length > 1) {
    parts.pop();
  }

  const name = parts.join(" ");
  return name.replace(/\b\w/g, (c) => c.toUpperCase());
}
