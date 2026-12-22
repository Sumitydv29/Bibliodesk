import { useEffect } from 'react';
import {
  ASSET_PATHS,
  BOOK_REVIEWS,
  READING_GUIDES,
  type AppRoute,
} from '../data/editorialData';
import { routeToHref } from './routes';

interface SeoMeta {
  title: string;
  description: string;
  ogType: 'website' | 'book' | 'article';
  image: string;
  imageAlt: string;
  imageWidth: string;
  imageHeight: string;
  canonicalPath: string;
}

const DEFAULT_META: SeoMeta = {
  title: 'BiblioDesk | Curated Books, Deep Reviews & Reading Guides',
  description:
    'Discover honest book reviews, curated reading guides, and direct answers to software engineering and architecture questions.',
  ogType: 'website',
  image: ASSET_PATHS.guideSystemDesign,
  imageAlt:
    'Editorial guide cover featuring software architecture books, rolled system blueprints, a brass compass, and coffee on a warm oak desk',
  imageWidth: '1376',
  imageHeight: '768',
  canonicalPath: '/',
};

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const trimmed = text.slice(0, maxLength - 1);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${(lastSpace > 40 ? trimmed.slice(0, lastSpace) : trimmed).trimEnd()}…`;
}

function resolveSeoMeta(route: AppRoute): SeoMeta {
  switch (route.view) {
    case 'home':
      return DEFAULT_META;
    case 'guides': {
      const guide =
        READING_GUIDES.find((g) => g.slug === route.slug) ?? READING_GUIDES[0];

      if (guide.slug === 'best-system-design-books-2027') {
        return {
          title: 'Best System Design Books for 2027 | BiblioDesk',
          description:
            'Compare the top system design books for beginners and senior engineers. Includes difficulty ratings, focus areas, and quick reading verdicts.',
          ogType: 'article',
          image: guide.imageUrl,
          imageAlt: guide.imageAlt,
          imageWidth: '1376',
          imageHeight: '768',
          canonicalPath: '/guides/best-system-design-books-2027',
        };
      }

      const guideTitle =
        guide.slug === 'clean-architecture-vs-clean-code'
          ? 'Clean Architecture vs. Clean Code | BiblioDesk'
          : 'Foundational CS Library Guide | BiblioDesk';

      return {
        title: truncateText(guideTitle, 59),
        description: truncateText(guide.summary, 154),
        ogType: 'article',
        image: guide.imageUrl,
        imageAlt: guide.imageAlt,
        imageWidth: '1376',
        imageHeight: '768',
        canonicalPath: `/guides/${guide.slug}`,
      };
    }
    case 'books': {
      const book =
        BOOK_REVIEWS.find((b) => b.slug === route.slug) ?? BOOK_REVIEWS[0];

      if (book.slug === 'clean-architecture') {
        return {
          title: 'Clean Architecture Review (2027) | BiblioDesk',
          description:
            'In-depth review of Clean Architecture by Robert C. Martin. Key takeaways, who should read it, specs, and direct answers to common questions.',
          ogType: 'book',
          image: ASSET_PATHS.guideCleanVsCode,
          imageAlt:
            'Two linen-bound software engineering books beside a fountain pen and architecture notebook representing Clean Architecture review',
          imageWidth: '1376',
          imageHeight: '768',
          canonicalPath: '/books/clean-architecture',
        };
      }

      const bookTitle =
        book.slug === 'designing-data-intensive-applications'
          ? 'DDIA Review (2027) | BiblioDesk'
          : book.slug === 'the-design-of-everyday-things'
            ? 'Design of Everyday Things Review (2027) | BiblioDesk'
            : `${book.shortTitle} Review (2027) | BiblioDesk`;

      const bookImage =
        book.slug === 'designing-data-intensive-applications'
          ? ASSET_PATHS.guideSystemDesign
          : ASSET_PATHS.guideCsLibrary;

      const bookImageAlt =
        book.slug === 'designing-data-intensive-applications'
          ? 'Technical engineering books and distributed systems blueprints representing Designing Data-Intensive Applications review'
          : `${book.shortTitle} editorial review cover featured on a curated dark walnut bookshelf`;

      return {
        title: truncateText(bookTitle, 59),
        description: truncateText(
          `In-depth review of ${book.shortTitle} by ${book.author}. ${book.verdictSummary}`,
          154
        ),
        ogType: 'book',
        image: bookImage,
        imageAlt: bookImageAlt,
        imageWidth: '1376',
        imageHeight: '768',
        canonicalPath: `/books/${book.slug}`,
      };
    }
    case 'faq':
      return {
        title: 'Ask BiblioDesk | Book Comparisons & Reading FAQs',
        description:
          'Get direct 40–60 word answers to common questions about software architecture books, learning paths, and technical reading.',
        ogType: 'website',
        image: ASSET_PATHS.guideCleanVsCode,
        imageAlt:
          'Two linen-bound engineering books beside a fountain pen representing BiblioDesk FAQ and book comparison hub',
        imageWidth: '1376',
        imageHeight: '768',
        canonicalPath: '/faq',
      };
    case 'about':
      return {
        title: 'Editorial Standards & Charter | BiblioDesk',
        description:
          'How BiblioDesk evaluates books cover-to-cover with zero publisher sponsorships, annual ISBN audits, and explicit skip criteria.',
        ogType: 'website',
        image: ASSET_PATHS.guideCsLibrary,
        imageAlt:
          'Curated dark walnut bookshelf filled with classic clothbound computer science and design volumes',
        imageWidth: '1376',
        imageHeight: '768',
        canonicalPath: '/about',
      };
    case 'search':
      return {
        title: truncateText(
          route.query
            ? `Search: ${route.query} | BiblioDesk`
            : 'Search Reviews & Guides | BiblioDesk',
          59
        ),
        description:
          'Search practitioner-written book reviews, system design reading guides, and answer-first FAQs on BiblioDesk.',
        ogType: 'website',
        image: ASSET_PATHS.guideSystemDesign,
        imageAlt: DEFAULT_META.imageAlt,
        imageWidth: '1376',
        imageHeight: '768',
        canonicalPath: routeToHref({ view: 'search', query: '' }).split('?')[0],
      };
  }
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useRouteSeo(route: AppRoute) {
  useEffect(() => {
    const meta = resolveSeoMeta(route);
    const origin = window.location.origin;
    const absoluteUrl = `${origin}${meta.canonicalPath}`;
    const absoluteImage = meta.image.startsWith('http')
      ? meta.image
      : `${origin}${meta.image}`;

    document.title = meta.title;
    setCanonicalLink(absoluteUrl);

    setMetaTag('name', 'robots', 'index, follow');
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:type', meta.ogType);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', absoluteUrl);
    setMetaTag('property', 'og:image', absoluteImage);
    setMetaTag('property', 'og:image:width', meta.imageWidth);
    setMetaTag('property', 'og:image:height', meta.imageHeight);
    setMetaTag('property', 'og:image:alt', meta.imageAlt);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', absoluteImage);
    setMetaTag('name', 'twitter:image:alt', meta.imageAlt);
  }, [route]);
}
