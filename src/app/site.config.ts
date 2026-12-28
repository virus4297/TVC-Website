/** One place for details that appear on many pages. */
export const SITE = {
  name: 'The Viral Company',
  email: 'hello@theviralcompany.com.au',
  /** Where the Book a demo form is sent (infra/demo-form). */
  demoFormUrl: 'https://d3i1y629dd.execute-api.ap-southeast-1.amazonaws.com/demo',
  linkedin: 'https://www.linkedin.com/in/viralap97/',
  github: 'https://github.com/virus4297',
  location: 'Melbourne, Australia',
  /** Google Analytics measurement ID, like 'G-XXXXXXXXXX'. Empty means no tracking. */
  analyticsId: 'G-WLBJ8VKCZQ',
  /** Visits are only counted on these addresses. */
  liveHosts: ['www.theviralcompany.com.au', 'theviralcompany.com.au'],
};

export function mailto(subject: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
}
