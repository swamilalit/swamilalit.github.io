import profile from '../data/profile.json';

export type Profile = typeof profile;
export { profile };

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Markdown-lite (**bold**, *italic*) to HTML, escaped. */
export function inline(s: string): string {
  return escape(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

/** Strip markdown markers for attributes and plain text. */
export const plain = (s: string) => s.replace(/\*\*?(.+?)\*\*?/g, '$1');

// Money, percentages, "30M+", "1,000+", AUC values: the numbers a reader scans for.
const METRIC =
  /(\$[\d.,]+[KMB]?\+?(?:\/(?:month|yr))?|SAR [\d.,]+[KMB]\+?|[\d.,]+[KMB]\+|\d[\d,]*\+|\d[\d.]*%\+?|0\.\d+ AUC|AUC [\d.–]+)/g;

/** Escape, then emphasise the metrics in a bullet. */
export function withMetrics(s: string): string {
  return escape(s).replace(METRIC, '<span class="metric">$1</span>');
}

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
