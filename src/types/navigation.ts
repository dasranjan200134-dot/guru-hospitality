export type AppRoute =
  | 'home'
  | 'about'
  | 'our-team'
  | 'employers'
  | 'employees'
  | 'career'
  | 'product-offering'
  | 'services'
  | 'flexsourcing'
  | 'social-media'
  | 'faq'
  | 'contact';

export const ROUTE_TO_PATH: Record<AppRoute, string> = {
  home: '/',
  about: '/about',
  'our-team': '/our-team',
  employers: '/employers',
  employees: '/employees',
  career: '/career',
  'product-offering': '/product-offering',
  services: '/services',
  flexsourcing: '/flexsourcing',
  'social-media': '/social-media',
  faq: '/faq',
  contact: '/contact',
};

export const ROUTE_TO_HASH: Record<AppRoute, string> = {
  home: '#/',
  about: '#/about',
  'our-team': '#/our-team',
  employers: '#/employers',
  employees: '#/employees',
  career: '#/career',
  'product-offering': '#/product-offering',
  services: '#/services',
  flexsourcing: '#/flexsourcing',
  'social-media': '#/social-media',
  faq: '#/faq',
  contact: '#/contact',
};

export const PATH_TO_ROUTE: Record<string, AppRoute> = {
  '/': 'home',
  '/about': 'about',
  '/about-us': 'about',
  '/our-team': 'our-team',
  '/team': 'our-team',
  '/employers': 'employers',
  '/employees': 'employees',
  '/career': 'career',
  '/careers': 'career',
  '/product-offering': 'product-offering',
  '/product-offerings': 'product-offering',
  '/services': 'services',
  '/flexsourcing': 'flexsourcing',
  '/social-media': 'social-media',
  '/faq': 'faq',
  '/contact': 'contact',
};

export function resolveRouteFromPath(pathname: string): AppRoute {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return PATH_TO_ROUTE[normalized] ?? 'home';
}

export function resolveRouteFromLocation(
  hash: string = typeof window !== 'undefined' ? window.location.hash : '',
  pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/'
): AppRoute {
  if (hash && hash.length > 1) {
    const cleanHash = hash.replace(/^#!?/, '');
    const normalizedHash = (cleanHash.startsWith('/') ? cleanHash : `/${cleanHash}`)
      .toLowerCase()
      .replace(/\/+$/, '') || '/';
    if (PATH_TO_ROUTE[normalizedHash]) {
      return PATH_TO_ROUTE[normalizedHash];
    }
  }
  return resolveRouteFromPath(pathname);
}
