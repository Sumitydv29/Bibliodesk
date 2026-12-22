import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Clock,
  HelpCircle,
  Search,
} from 'lucide-react';
import {
  BOOK_REVIEWS,
  READING_GUIDES,
  TOPICS,
  type AppRoute,
  type TopicFilter,
} from '../data/editorialData';
import { ArchivalBookCover } from './ArchivalBookCover';
import { EditorialImage } from './EditorialImage';
import { InternalLink } from './InternalLink';
import { StarRating } from './StarRating';

interface HomeViewProps {
  onNavigate: (route: AppRoute) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}

export function HomeView({
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: HomeViewProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<TopicFilter>('All Topics');

  const filteredGuides = useMemo(() => {
    if (selectedTopic === 'All Topics') return READING_GUIDES;
    const matches = READING_GUIDES.filter((g) => g.topics.includes(selectedTopic));
    return matches.length > 0 ? matches : READING_GUIDES;
  }, [selectedTopic]);

  const filteredReviews = useMemo(() => {
    if (selectedTopic === 'All Topics') return BOOK_REVIEWS;
    const matches = BOOK_REVIEWS.filter((b) => b.topics.includes(selectedTopic));
    return matches.length > 0 ? matches : BOOK_REVIEWS;
  }, [selectedTopic]);

  const topicHasExactGuides =
    selectedTopic === 'All Topics' ||
    READING_GUIDES.some((g) => g.topics.includes(selectedTopic));
  const topicHasExactReviews =
    selectedTopic === 'All Topics' ||
    BOOK_REVIEWS.some((b) => b.topics.includes(selectedTopic));

  function handleHeroSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    if (!trimmed) {
      onNavigate({ view: 'faq' });
      return;
    }
    onNavigate({ view: 'search', query: trimmed });
  }

  return (
    <main className="flex-1">
      {/* Editorial Hero Section */}
      <section className="border-b border-border bg-surface-card">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
            <p className="text-xs font-medium tracking-wide text-text-secondary">
              Independent Digital Reading Magazine · Zero Sponsorship Bias
            </p>
            <h1 className="font-headline text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-on-surface text-balance">
              Curated Books, Deep Reviews &amp; Honest Reading Guides
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-text-secondary max-w-2xl">
              Practitioner-written book verdicts, side-by-side comparisons, and answer-first reading paths—structured for clarity and lasting utility.
            </p>

            {/* Central Search Form */}
            <form
              onSubmit={handleHeroSearchSubmit}
              className="w-full max-w-2xl mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            >
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  aria-label="Search books, authors, or reading questions"
                  placeholder="Search books, authors, or reading questions..."
                  className="w-full h-12 pl-11 pr-4 rounded-[8px] bg-surface border border-border text-on-surface placeholder:text-text-secondary text-sm sm:text-[15px] focus:outline-none focus:border-primary transition-colors duration-150"
                />
              </div>
              <button
                type="submit"
                className="h-12 px-6 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap cursor-pointer transition-colors duration-150"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Direct Hub Links for Clear Crawl Path */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-text-secondary">
              <InternalLink
                to={{ view: 'books', slug: 'clean-architecture' }}
                onNavigate={onNavigate}
                className="text-primary hover:text-primary-hover underline underline-offset-2"
              >
                Read our full Clean Architecture review
              </InternalLink>
              <span aria-hidden="true" className="text-border-strong">·</span>
              <InternalLink
                to={{ view: 'guides', slug: 'best-system-design-books-2027' }}
                onNavigate={onNavigate}
                className="text-primary hover:text-primary-hover underline underline-offset-2"
              >
                Compare the best system design books for 2027
              </InternalLink>
              <span aria-hidden="true" className="text-border-strong">·</span>
              <InternalLink
                to={{ view: 'faq' }}
                onNavigate={onNavigate}
                className="text-primary hover:text-primary-hover underline underline-offset-2"
              >
                Explore software architecture FAQs
              </InternalLink>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Browse by Topic Filter Bar */}
      <section
        aria-label="Quick browse by topic"
        className="border-b border-border bg-surface-sidebar"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <span className="text-xs font-medium text-text-secondary whitespace-nowrap shrink-0">
            Quick Browse by Topic:
          </span>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter content by topic">
            {TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3.5 py-1.5 rounded-[8px] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-card border border-border text-on-surface-subtle hover:border-border-strong hover:text-on-surface'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Reading Guides (3-Column Editorial Card Grid) */}
      <section
        id="featured-guides"
        className="max-w-7xl mx-auto px-5 sm:px-8 py-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl sm:text-[28px] font-semibold tracking-tight text-on-surface">
              Featured Reading Guides
            </h2>
            <p className="text-sm text-text-secondary">
              {selectedTopic === 'All Topics'
                ? 'Deep-dive comparisons and structured reading paths updated for 2027.'
                : topicHasExactGuides
                  ? `Showing reading guides tagged with ${selectedTopic}.`
                  : `Showing all reading guides (no exact guide match yet for ${selectedTopic}).`}
            </p>
          </div>
          <InternalLink
            to={{ view: 'guides', slug: 'best-system-design-books-2027' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore system design reading guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </InternalLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredGuides.map((guide, index) => {
            const isPrimaryHero = index === 0;
            return (
            <article
              key={guide.slug}
              className="bg-surface-card border border-border rounded-[12px] overflow-hidden flex flex-col h-full hover:border-border-strong transition-colors duration-150"
            >
              <InternalLink
                to={{ view: 'guides', slug: guide.slug }}
                onNavigate={onNavigate}
                aria-label={guide.homeCtaLabel}
                className="block w-full aspect-[16/9] overflow-hidden bg-surface-subtle"
              >
                <EditorialImage
                  src={guide.imageUrl}
                  alt={guide.imageAlt}
                  width={1376}
                  height={768}
                  loading={isPrimaryHero ? 'eager' : 'lazy'}
                  decoding={isPrimaryHero ? 'sync' : 'async'}
                  fetchPriority={isPrimaryHero ? 'high' : 'auto'}
                  fallbackLabel={guide.category}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </InternalLink>

              <div className="p-5 flex flex-col flex-1 justify-between gap-5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-text-secondary">
                    <span className="font-medium text-available">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h3 className="font-headline text-lg font-semibold leading-snug text-on-surface text-balance">
                    <InternalLink
                      to={{ view: 'guides', slug: guide.slug }}
                      onNavigate={onNavigate}
                      className="text-left hover:text-primary transition-colors"
                    >
                      {guide.title}
                    </InternalLink>
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-subtle">
                    {guide.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex flex-col gap-2">
                  <span className="text-xs font-medium text-text-secondary">
                    By {guide.author.name}
                  </span>
                  <InternalLink
                    to={{ view: 'guides', slug: guide.slug }}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                  >
                    <span>{guide.homeCtaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </InternalLink>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </section>

      {/* Latest Editorial Reviews Strip (2-Column Horizontal Cards) */}
      <section
        id="latest-reviews"
        className="max-w-7xl mx-auto px-5 sm:px-8 pb-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl sm:text-[28px] font-semibold tracking-tight text-on-surface">
              Latest Editorial Reviews
            </h2>
            <p className="text-sm text-text-secondary">
              {selectedTopic === 'All Topics'
                ? 'Concise, one-sentence verdicts paired with structured entity facts and reader FAQs.'
                : topicHasExactReviews
                  ? `Showing reviewed editions in ${selectedTopic}.`
                  : `Showing all reviews (no exact book match yet for ${selectedTopic}).`}
            </p>
          </div>
          <InternalLink
            to={{ view: 'books', slug: 'clean-architecture' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse structured book reviews</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </InternalLink>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {filteredReviews.map((book) => {
            const isSaved = bookmarks.includes(book.slug);
            return (
              <article
                key={book.slug}
                className="bg-surface-card border border-border rounded-[12px] p-5 flex gap-5 items-start h-full hover:border-border-strong transition-colors duration-150"
              >
                <InternalLink
                  to={{ view: 'books', slug: book.slug }}
                  onNavigate={onNavigate}
                  className="w-24 aspect-[3/4] rounded-[6px] overflow-hidden border border-border shrink-0 transition-transform duration-150 hover:-translate-y-0.5"
                  aria-label={book.homeCtaLabel}
                >
                  <ArchivalBookCover
                    variant={book.coverVariant}
                    title={book.shortTitle}
                    author={book.author}
                    alt={book.coverAlt}
                    size="sm"
                    className="w-full h-full"
                  />
                </InternalLink>

                <div className="flex flex-col flex-1 justify-between gap-3 min-w-0 h-full">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-text-secondary truncate">
                        {book.category}
                      </span>
                      <StarRating rating={book.rating} showValue size="sm" />
                    </div>

                    <h3 className="font-headline text-lg font-semibold leading-snug text-on-surface">
                      <InternalLink
                        to={{ view: 'books', slug: book.slug }}
                        onNavigate={onNavigate}
                        className="text-left hover:text-primary transition-colors"
                      >
                        {book.shortTitle}
                      </InternalLink>
                    </h3>

                    <p className="text-[13px] text-text-secondary">
                      {book.authorDisplay}
                    </p>

                    <p className="text-sm leading-relaxed text-on-surface-subtle mt-1">
                      <strong className="font-semibold text-on-surface">
                        Verdict:
                      </strong>{' '}
                      {book.verdictSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <InternalLink
                      to={book.homeTarget}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                    >
                      <span>{book.homeCtaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </InternalLink>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(book.slug)}
                      aria-label={
                        isSaved
                          ? `Remove ${book.shortTitle} from reading list`
                          : `Save ${book.shortTitle} to reading list`
                      }
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-[6px] border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                        isSaved
                          ? 'bg-primary-container border-border-strong text-primary'
                          : 'bg-surface border-border text-text-secondary hover:text-on-surface hover:border-border-strong'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isSaved ? 'fill-primary' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Answer-First FAQ Hub Callout Band */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">
        <div className="bg-surface-card border border-border rounded-[12px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <span className="w-10 h-10 rounded-[8px] bg-primary-container text-primary flex items-center justify-center shrink-0 mt-0.5">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Have a Quick Question About Reading Order?
              </h2>
              <p className="text-sm leading-relaxed text-on-surface-subtle">
                Browse concise 40–60 word answers comparing Clean Architecture vs. Clean Code, DDIA relevance in 2027, and beginner study paths.
              </p>
            </div>
          </div>
          <InternalLink
            to={{ view: 'faq' }}
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Explore software architecture FAQs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </InternalLink>
        </div>
      </section>
    </main>
  );
}
