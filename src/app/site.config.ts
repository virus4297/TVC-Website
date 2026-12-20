/** One place for details that appear on many pages. */
export const SITE = {
  name: 'The Viral Company',
  email: 'viral1997@gmail.com',
  linkedin: 'https://www.linkedin.com/in/viralap97/',
  github: 'https://github.com/virus4297',
  location: 'Melbourne, Australia',
};

export function mailto(subject: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
}
