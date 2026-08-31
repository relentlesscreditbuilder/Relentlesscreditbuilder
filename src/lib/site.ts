// Central site constants — update once when the custom domain goes live.
export const SITE_URL = 'https://www.relentlesscreditbuilder.com';

export function canonical(path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean === '/' ? '/' : clean}`;
}
