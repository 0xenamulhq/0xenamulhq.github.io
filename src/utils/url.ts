/**
 * Prefix an internal path with the configured base path so links keep working
 * on GitHub Pages project sites (e.g. /my-repo/) as well as on Netlify (/).
 *
 *   url('/writeups/')  ->  '/my-repo/writeups/'   (project site)
 *   url('/#skills')    ->  '/#skills'             (root site)
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
