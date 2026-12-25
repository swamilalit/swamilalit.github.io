// The website view of the Profile, built by scripts/render from profile/profile.toml.
// Every value is ready to show: plain text, or HTML in fields named *_html (already
// escaped, with impact numbers wrapped in .metric). Pages lay it out; they never
// reshape or reword it.
import data from '../data/profile.json';

/** A case study page (/work/<slug>/); see website_view in scripts/publishing.py. */
export interface CaseStudy {
  slug: string;
  url: string;
  title: string;
  summary: string;
  summary_html: string;
  company: string;
  company_id: string;
  dates: string;
  role: string;
  problem_html: string;
  approach_html: string[];
  results_html: string[];
  stack: string[];
  draft: boolean;
}

/** A project write-up (/projects/<slug>/). */
export type ProjectPage = (typeof data.project_pages)[number];

/** A recommendation shown with the writer's permission. */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  relation: string;
  url: string;
}

type Role = (typeof data.roles)[number];

// Lists that can be empty in the JSON get their element type spelled out here,
// since TypeScript infers an empty JSON array as never[].
export type View = Omit<typeof data, 'case_studies' | 'testimonials' | 'roles'> & {
  case_studies: CaseStudy[];
  testimonials: Testimonial[];
  roles: (Omit<Role, 'case_studies'> & { case_studies: { title: string; url: string }[] })[];
};

export const view = data as unknown as View;
