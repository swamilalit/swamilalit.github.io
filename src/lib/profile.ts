// The website view of the Profile, built by scripts/render from profile/profile.toml.
// Every value is ready to show: plain text, or HTML in fields named *_html (already
// escaped, with impact numbers wrapped in .metric). Pages lay it out; they never
// reshape or reword it.
import view from '../data/profile.json';

export type View = typeof view;
export { view };
