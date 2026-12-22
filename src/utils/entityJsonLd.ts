import { useEffect } from 'react';
import {
  BOOK_REVIEWS,
  READING_GUIDES,
  type AppRoute,
  type BookReview,
  type ReadingGuide,
} from '../data/editorialData';

const SCRIPT_ID = 'bibliodesk-entity-jsonld';

function toIsoDate(monthYear: string): string {
  const map: Record<string, string> = {
    Jan: '01',
    Feb: '02',
    Mar: '03',
    Apr: '04',
    May: '05',
    Jun: '06',
    Jul: '07',
    Aug: '08',
    Sep: '09',
    Oct: '10',
    Nov: '11',
    Dec: '12',
  };
  const [mon, yr] = monthYear.trim().split(/\s+/);
  if (yr && map[mon]) return `${yr}-${map[mon]}-01`;
  return '2026-12-22';
}

export function buildWebsiteJsonLd(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'BiblioDesk',
    url: `${origin}/`,
    description:
      'Independent digital reading magazine offering honest book reviews, curated reading guides, and direct answers to software engineering and architecture questions.',
    inLanguage: 'en',
    publisher: {
      '@type': 'Organization',
      name: 'BiblioDesk',
      url: `${origin}/`,
      description:
        'Practitioner-led editorial publication focused on zero-sponsorship book verdicts, structured comparisons, and reading guides.',
    },
  };
}

export function buildBookJsonLd(book: BookReview, origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.shortTitle,
    alternateName: book.title,
    author: {
      '@type': 'Person',
      name: book.author,
    },
    isbn: book.metadata.isbn13,
    bookEdition: book.metadata.edition,
    genre: book.category,
    description: `${book.verdictSummary} Ideal for: ${book.whoShouldRead}`,
    url: `${origin}/books/${book.slug}`,
    inLanguage: 'en',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: book.rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: book.ratingCount,
    },
    review: book.readerReviews.map((rev) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: rev.reviewer,
        jobTitle: rev.role,
      },
      datePublished: toIsoDate(rev.date),
      reviewBody: rev.quote,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: rev.rating,
        bestRating: 5,
        worstRating: 1,
      },
      publisher: {
        '@type': 'Organization',
        name: 'BiblioDesk',
      },
    })),
  };
}

export function buildArticleJsonLd(guide: ReadingGuide, origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.summary,
    url: `${origin}/guides/${guide.slug}`,
    image: guide.imageUrl.startsWith('http')
      ? guide.imageUrl
      : `${origin}${guide.imageUrl}`,
    datePublished: '2026-09-15',
    dateModified: '2026-12-22',
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      name: guide.author.name,
      jobTitle: guide.author.role,
      description: `${guide.author.role}. ${guide.author.credentials}.`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'BiblioDesk',
      url: `${origin}/`,
    },
  };
}

export function useEntityJsonLd(route: AppRoute) {
  useEffect(() => {
    const origin = window.location.origin;
    let payload: Record<string, unknown> | null = null;

    if (route.view === 'home') {
      payload = buildWebsiteJsonLd(origin);
    } else if (route.view === 'books') {
      const book =
        BOOK_REVIEWS.find((b) => b.slug === route.slug) ?? BOOK_REVIEWS[0];
      payload = buildBookJsonLd(book, origin);
    } else if (route.view === 'guides') {
      const guide =
        READING_GUIDES.find((g) => g.slug === route.slug) ?? READING_GUIDES[0];
      payload = buildArticleJsonLd(guide, origin);
    } else {
      payload = buildWebsiteJsonLd(origin);
    }

    const existing = document.getElementById(SCRIPT_ID);
    const script =
      (existing as HTMLScriptElement | null) ?? document.createElement('script');
    script.id = SCRIPT_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload, null, 2);

    if (!existing) {
      document.head.appendChild(script);
    }
  }, [route]);
}
