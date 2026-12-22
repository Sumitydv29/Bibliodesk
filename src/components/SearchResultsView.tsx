import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  BOOK_REVIEWS,
  FAQ_ITEMS,
  READING_GUIDES,
  type AppRoute,
} from '../data/editorialData';
import { ArchivalBookCover } from './ArchivalBookCover';
import { Breadcrumbs } from './Breadcrumbs';
import { InternalLink } from './InternalLink';
import { StarRating } from './StarRating';

interface SearchResultsViewProps {
  initialQuery: string;
  onNavigate: (route: AppRoute) => void;
}

export function SearchResultsView({
  initialQuery,
  onNavigate,
}: SearchResultsViewProps) {
  const [inputQuery, setInputQuery] = useState(initialQuery);
  const activeQuery = initialQuery.trim().toLowerCase();

  useEffect(() => {
    setInputQuery(initialQuery);
  }, [initialQuery]);

  const matchedGuides = useMemo(() => {
    if (!activeQuery) return READING_GUIDES;
    return READING_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(activeQuery) ||
        g.summary.toLowerCase().includes(activeQuery) ||
        g.category.toLowerCase().includes(activeQuery) ||
        g.author.name.toLowerCase().includes(activeQuery)
    );
  }, [activeQuery]);

  const matchedReviews = useMemo(() => {
    if (!activeQuery) return BOOK_REVIEWS;
    return BOOK_REVIEWS.filter(
      (b) =>
        b.title.toLowerCase().includes(activeQuery) ||
        b.author.toLowerCase().includes(activeQuery) ||
        b.category.toLowerCase().includes(activeQuery) ||
        b.verdictSummary.toLowerCase().includes(activeQuery)
    );
  }, [activeQuery]);

  const matchedFaqs = useMemo(() => {
    if (!activeQuery) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(activeQuery) ||
        f.answer.toLowerCase().includes(activeQuery) ||
        f.category.toLowerCase().includes(activeQuery)
    );
  }, [activeQuery]);

  const totalCount =
    matchedGuides.length + matchedReviews.length + matchedFaqs.length;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onNavigate({ view: 'search', query: inputQuery.trim() });
  }

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-8 flex flex-col gap-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: { view: 'home' } },
          { label: initialQuery.trim() ? `Search: ${initialQuery.trim()}` : 'Search' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="flex flex-col gap-4 pb-6 border-b border-border">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
            {initialQuery.trim()
              ? `Search results for "${initialQuery.trim()}"`
              : 'Search BiblioDesk'}
          </h1>
          <p className="text-xs font-medium text-text-secondary tabular-nums">
            {totalCount} {totalCount === 1 ? 'match' : 'matches'} across reading guides, book reviews, and FAQs
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-2xl"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Search books, authors, or questions..."
              aria-label="Search BiblioDesk"
              className="w-full h-11 pl-11 pr-4 rounded-[8px] bg-surface-card border border-border text-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-5 rounded-[8px] bg-primary text-on-primary text-xs font-medium hover:bg-primary-hover cursor-pointer whitespace-nowrap"
          >
            Update Search
          </button>
        </form>
      </header>

      {totalCount === 0 ? (
        <section className="bg-surface-card border border-border rounded-[12px] p-10 text-center flex flex-col items-center gap-3">
          <h2 className="font-headline text-xl font-semibold text-on-surface">
            No results for &ldquo;{initialQuery.trim()}&rdquo;
          </h2>
          <p className="text-sm text-text-secondary max-w-md">
            Try searching for &ldquo;Clean Architecture&rdquo;, &ldquo;system design&rdquo;, &ldquo;Don Norman&rdquo;, or &ldquo;Dune&rdquo;.
          </p>
          <InternalLink
            to={{ view: 'home' }}
            onNavigate={onNavigate}
            className="mt-1 px-4 py-2 rounded-[8px] bg-primary text-on-primary text-xs font-medium hover:bg-primary-hover"
          >
            Return to BiblioDesk Homepage
          </InternalLink>
        </section>
      ) : (
        <div className="flex flex-col gap-8">
          {matchedGuides.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Reading Guides ({matchedGuides.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchedGuides.map((guide) => (
                  <InternalLink
                    key={guide.slug}
                    to={{ view: 'guides', slug: guide.slug }}
                    onNavigate={onNavigate}
                    className="text-left bg-surface-card border border-border rounded-[12px] p-5 flex flex-col justify-between gap-3 hover:border-border-strong transition-colors"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-available">
                        {guide.category} · {guide.readTime}
                      </span>
                      <h3 className="font-headline text-base font-semibold text-on-surface">
                        {guide.title}
                      </h3>
                      <p className="text-sm text-on-surface-subtle">
                        {guide.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      <span>{guide.homeCtaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </InternalLink>
                ))}
              </div>
            </section>
          )}

          {matchedReviews.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Book Reviews ({matchedReviews.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchedReviews.map((book) => (
                  <InternalLink
                    key={book.slug}
                    to={{ view: 'books', slug: book.slug }}
                    onNavigate={onNavigate}
                    className="text-left bg-surface-card border border-border rounded-[12px] p-4 flex gap-4 items-start hover:border-border-strong transition-colors"
                  >
                    <div className="w-16 aspect-[3/4] rounded-[6px] overflow-hidden border border-border shrink-0">
                      <ArchivalBookCover
                        variant={book.coverVariant}
                        title={book.shortTitle}
                        author={book.author}
                        alt={book.coverAlt}
                        size="sm"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <StarRating rating={book.rating} showValue size="sm" />
                      <h3 className="font-headline text-base font-semibold text-on-surface">
                        {book.shortTitle}
                      </h3>
                      <p className="text-xs text-text-secondary">
                        {book.authorDisplay}
                      </p>
                      <p className="text-xs text-on-surface-subtle line-clamp-2 mt-0.5">
                        {book.verdictSummary}
                      </p>
                    </div>
                  </InternalLink>
                ))}
              </div>
            </section>
          )}

          {matchedFaqs.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                FAQ &amp; Direct Answers ({matchedFaqs.length})
              </h2>
              <div className="flex flex-col gap-3">
                {matchedFaqs.map((faq) => (
                  <InternalLink
                    key={faq.id}
                    to={{ view: 'faq' }}
                    onNavigate={onNavigate}
                    className="text-left bg-surface-card border border-border rounded-[12px] p-5 flex flex-col gap-1.5 hover:border-border-strong transition-colors"
                  >
                    <span className="text-xs font-medium text-text-secondary">
                      {faq.category} · {faq.wordCount} words
                    </span>
                    <h3 className="font-headline text-base font-semibold text-on-surface">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-on-surface-subtle line-clamp-2">
                      {faq.answer}
                    </p>
                  </InternalLink>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
