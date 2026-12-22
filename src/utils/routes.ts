import type { AppRoute } from '../data/editorialData';

export function normalizeGuideSlug(slug: string): string {
  if (!slug || slug === 'system-design-books-2027') {
    return 'best-system-design-books-2027';
  }
  return slug;
}

export function routeToHref(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'guides':
      return `/guides/${normalizeGuideSlug(route.slug)}`;
    case 'books':
      return `/books/${route.slug}`;
    case 'faq':
      return '/faq';
    case 'about':
      return '/about';
    case 'search':
      return `/search?q=${encodeURIComponent(route.query)}`;
  }
}

export function parseRouteFromPath(
  rawPath: string,
  rawSearch: string
): AppRoute {
  const path = rawPath.replace(/\/+$/, '') || '/';

  if (path === '/') return { view: 'home' };

  if (path === '/guides') {
    return { view: 'guides', slug: 'best-system-design-books-2027' };
  }
  if (path.startsWith('/guides/')) {
    const slug = path.slice('/guides/'.length).trim();
    return { view: 'guides', slug: normalizeGuideSlug(slug) };
  }

  if (path === '/books' || path === '/reviews') {
    return { view: 'books', slug: 'clean-architecture' };
  }
  if (path.startsWith('/books/')) {
    const slug = path.slice('/books/'.length).trim();
    return { view: 'books', slug: slug || 'clean-architecture' };
  }
  if (path.startsWith('/reviews/')) {
    const slug = path.slice('/reviews/'.length).trim();
    return { view: 'books', slug: slug || 'clean-architecture' };
  }

  if (path === '/faq') return { view: 'faq' };
  if (path === '/about') return { view: 'about' };
  if (path === '/search') {
    const params = new URLSearchParams(rawSearch);
    return { view: 'search', query: params.get('q') || '' };
  }

  return { view: 'home' };
}

export function parseLocation(): AppRoute {
  if (typeof window === 'undefined') return { view: 'home' };

  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('/')) {
    const [hashPath, hashSearch = ''] = hash.split('?');
    return parseRouteFromPath(hashPath, hashSearch);
  }

  return parseRouteFromPath(window.location.pathname, window.location.search);
}
