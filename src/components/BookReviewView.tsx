import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Info,
  ListChecks,
} from 'lucide-react';
import {
  BOOK_REVIEWS,
  type AppRoute,
  type BookReview,
} from '../data/editorialData';
import { ArchivalBookCover } from './ArchivalBookCover';
import { Breadcrumbs } from './Breadcrumbs';
import { InternalLink } from './InternalLink';
import { StarRating } from './StarRating';
import { countWords, useFaqPageJsonLd } from '../utils/faqJsonLd';

interface BookReviewViewProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}

export function BookReviewView({
  slug,
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: BookReviewViewProps) {
  const book: BookReview =
    BOOK_REVIEWS.find((b) => b.slug === slug) ?? BOOK_REVIEWS[0];
  const isSaved = bookmarks.includes(book.slug);

  useFaqPageJsonLd(book.faqs);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-8 flex flex-col gap-8">
      {/* Breadcrumb + Book Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Breadcrumbs
          items={[
            { label: 'Home', to: { view: 'home' } },
            {
              label: 'Book Reviews',
              to: { view: 'books', slug: 'clean-architecture' },
            },
            { label: book.shortTitle },
          ]}
          onNavigate={onNavigate}
        />

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="navigation"
          aria-label="Switch reviewed book"
        >
          {BOOK_REVIEWS.map((item) => {
            const active = item.slug === book.slug;
            return (
              <InternalLink
                key={item.slug}
                to={{ view: 'books', slug: item.slug }}
                onNavigate={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-border text-on-surface-subtle hover:border-border-strong'
                }`}
              >
                {item.shortTitle === 'Designing Data-Intensive Applications'
                  ? 'DDIA'
                  : item.shortTitle === 'The Design of Everyday Things'
                    ? 'Everyday Things'
                    : item.shortTitle}
              </InternalLink>
            );
          })}
        </div>
      </div>

      {/* Top Section: Book Overview + Key Verdict */}
      <article className="flex flex-col gap-8">
      <section className="bg-surface-card border border-border rounded-[12px] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Book Cover */}
          <figure className="w-48 sm:w-56 shrink-0 mx-auto md:mx-0 flex flex-col gap-2">
            <div className="w-full aspect-[3/4] rounded-[10px] overflow-hidden border border-border shadow-sm">
              <ArchivalBookCover
                variant={book.coverVariant}
                title={book.shortTitle}
                author={book.author}
                alt={book.coverAlt}
                size="lg"
                className="w-full h-full"
              />
            </div>
            <figcaption className="text-[11px] leading-snug text-text-secondary text-center">
              {book.coverCaption}
            </figcaption>
          </figure>

          {/* Book Metadata & Verdict */}
          <div className="flex-1 min-w-0 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-medium text-text-secondary">
                    {book.category}
                  </span>
                  <span aria-hidden="true" className="text-border-strong">
                    ·
                  </span>
                  <span className="font-medium text-available">
                    {book.badgeLabel}
                  </span>
                  <span aria-hidden="true" className="text-border-strong">
                    ·
                  </span>
                  <StarRating
                    rating={book.rating}
                    showValue
                    size="md"
                    suffix={`(${book.ratingCount} verified reader ratings)`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(book.slug)}
                  aria-pressed={isSaved}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isSaved
                      ? 'bg-primary-container border-border-strong text-primary'
                      : 'bg-surface border-border text-on-surface-subtle hover:border-border-strong'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${isSaved ? 'fill-primary' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved to Shelf' : 'Save to Shelf'}</span>
                </button>
              </div>

              <h1 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-on-surface text-balance">
                {book.title}
              </h1>

              <p className="text-base text-text-secondary">
                By{' '}
                <a
                  href="#quick-facts"
                  className="text-primary hover:text-primary-hover underline underline-offset-2 font-medium"
                >
                  {book.author}
                </a>
                <span aria-hidden="true" className="mx-2 text-border-strong">
                  ·
                </span>
                <span className="text-sm text-available font-medium">
                  Last Updated: Dec 2026
                </span>
              </p>

              {book.readerReviews[0] && (
                <p className="text-xs text-text-secondary">
                  Reviewed by{' '}
                  <span className="font-semibold text-on-surface">
                    {book.readerReviews[0].reviewer}
                  </span>
                  , {book.readerReviews[0].role} · {book.readerReviews[0].verifiedLabel}
                </p>
              )}
            </div>

            {/* Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3.5 px-4 rounded-[8px] bg-surface border border-border">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium text-text-secondary">
                  Category
                </span>
                <span className="text-xs font-semibold text-on-surface">
                  {book.metadata.category}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium text-text-secondary">
                  Edition
                </span>
                <span className="text-xs font-semibold text-on-surface tabular-nums">
                  {book.metadata.edition}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium text-text-secondary">
                  Reading Level
                </span>
                <span className="text-xs font-semibold text-on-surface">
                  {book.metadata.readingLevel}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium text-text-secondary">
                  ISBN-13
                </span>
                <span className="text-xs font-mono font-medium text-on-surface tabular-nums">
                  {book.metadata.isbn13}
                </span>
              </div>
            </div>

            {/* Concise Citable Edition Summary */}
            <p className="text-sm leading-relaxed text-on-surface-subtle">
              <strong className="font-semibold text-on-surface">
                Citation summary:
              </strong>{' '}
              <em>{book.shortTitle}</em> by {book.author} ({book.metadata.edition}, ISBN{' '}
              <span className="font-mono tabular-nums">{book.metadata.isbn13}</span>)
              holds a {book.rating.toFixed(1)}/5 editorial rating for{' '}
              {book.metadata.readingLevel.toLowerCase()} readers and is best suited for{' '}
              {book.category.toLowerCase()} practitioners.
            </p>

            {/* Key Verdict Callout Box */}
            <div className="rounded-[10px] bg-surface-sidebar border border-border p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-lg font-semibold text-on-surface">
                  Key Verdict
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-available">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      Who Should Read This
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-on-surface-subtle">
                    {book.whoShouldRead}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-reserved">
                    <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      Who Should Skip It
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-on-surface-subtle">
                    {book.whoShouldSkip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Middle Section: Quick Facts Table + 3 Key Takeaways */}
      <section
        id="quick-facts"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Quick Facts Table (7 cols) */}
        <div className="lg:col-span-7 bg-surface-card border border-border rounded-[12px] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-border bg-surface-sidebar">
            <h2 className="font-headline text-lg font-semibold text-on-surface">
              Quick Facts &amp; Entity Details
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-border">
                {book.quickFacts.map((fact) => (
                  <tr key={fact.label}>
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-xs font-semibold text-text-secondary w-40 sm:w-48 align-top"
                    >
                      {fact.label}
                    </th>
                    <td className="px-5 py-3.5 text-sm text-on-surface tabular-nums">
                      {fact.linkTarget && fact.linkLabel ? (
                        <InternalLink
                          to={fact.linkTarget}
                          onNavigate={onNavigate}
                          className="text-primary hover:text-primary-hover underline underline-offset-2 font-medium text-left"
                        >
                          {fact.linkLabel}
                        </InternalLink>
                      ) : (
                        fact.value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3 Key Takeaways Card (5 cols) */}
        <div className="lg:col-span-5 bg-surface-card border border-border rounded-[12px] p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <h2 className="font-headline text-lg font-semibold text-on-surface">
              3 Key Takeaways
            </h2>
          </div>
          <ul className="flex flex-col gap-4">
            {book.takeaways.map((item, idx) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-primary-container text-primary text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-on-surface-subtle">
                  <strong className="font-semibold text-on-surface">
                    {item.title}:
                  </strong>{' '}
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Reading Guide Back-Link & Outbound Authority References */}
      <aside
        aria-label="Related reading guide and official publisher references"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        <div className="lg:col-span-5 bg-surface-sidebar border border-border rounded-[12px] p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-primary">
              {book.relatedGuideLink.kicker}
            </span>
            <h2 className="font-headline text-xl font-semibold text-on-surface leading-snug">
              {book.relatedGuideLink.title}
            </h2>
            <p className="text-sm text-on-surface-subtle leading-relaxed">
              See how {book.shortTitle} compares side-by-side with companion classics across difficulty, scope, and practical reading order.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <InternalLink
              to={book.relatedGuideLink.target}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover underline underline-offset-2"
            >
              <span>{book.relatedGuideLink.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </InternalLink>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface-card border border-border rounded-[12px] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-border bg-surface-sidebar flex flex-col gap-0.5">
            <h2 className="font-headline text-lg font-semibold text-on-surface">
              Official Publisher &amp; Author References
            </h2>
            <p className="text-xs text-text-secondary">
              External authority links verified for edition metadata and further reading.
            </p>
          </div>
          <ul className="divide-y divide-border flex-1">
            {book.externalReferences.map((ref) => (
              <li key={ref.url} className="px-5 py-4 flex flex-col gap-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover underline underline-offset-2"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <span className="text-xs font-medium text-text-secondary">
                    {ref.source}
                  </span>
                </div>
                <p className="text-xs text-on-surface-subtle">{ref.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Reader Reviews Section */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="font-headline text-2xl font-semibold text-on-surface">
            Reader Reviews
          </h2>
          <span className="text-xs font-medium text-text-secondary">
            {book.readerReviews.length} Approved Editorial Reviews
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {book.readerReviews.map((review) => (
            <article
              key={review.id}
              className="bg-surface-card border border-border rounded-[12px] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <StarRating rating={review.rating} size="md" />
                  <span className="text-xs text-text-secondary tabular-nums">
                    {review.date}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-on-surface-subtle">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="pt-3.5 border-t border-border flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-on-surface">
                    {review.reviewer}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {review.role}
                  </span>
                </div>
                <span className="text-xs font-medium text-available whitespace-nowrap shrink-0">
                  {review.verifiedLabel}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Embedded FAQPage Schema Section */}
      <section
        itemScope
        itemType="https://schema.org/FAQPage"
        className="flex flex-col gap-4 pb-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl font-semibold text-on-surface">
              What Do Readers Ask About {book.shortTitle}?
            </h2>
            <p className="text-sm text-text-secondary">
              Direct, 40–60 word answers structured for quick reference and featured snippets.
            </p>
          </div>
          <InternalLink
            to={{ view: 'faq' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover whitespace-nowrap shrink-0"
          >
            <span>Explore software architecture FAQs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </InternalLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {book.faqs.map((faq) => (
            <article
              key={faq.question}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className="bg-surface-card border border-border rounded-[12px] p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-2">
                <h3
                  itemProp="name"
                  className="font-headline text-base font-semibold text-on-surface leading-snug text-balance"
                >
                  {faq.question}
                </h3>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <p
                    itemProp="text"
                    className="text-sm leading-relaxed text-on-surface-subtle"
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-text-secondary tabular-nums">
                {countWords(faq.answer)} words · Direct Answer
              </span>
            </article>
          ))}
        </div>
      </section>
      </article>
    </main>
  );
}
