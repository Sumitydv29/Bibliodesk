import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Search,
  ThumbsUp,
} from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  type AppRoute,
  type FaqCategory,
} from '../data/editorialData';
import { Breadcrumbs } from './Breadcrumbs';
import { InternalLink } from './InternalLink';
import { countWords, useFaqPageJsonLd } from '../utils/faqJsonLd';

interface FaqHubViewProps {
  onNavigate: (route: AppRoute) => void;
  helpfulIds: string[];
  onToggleHelpful: (id: string) => void;
}

const CATEGORY_TEXT: Record<Exclude<FaqCategory, 'All Questions'>, string> = {
  'Book Comparisons': 'text-on-surface-subtle',
  'Learning Paths': 'text-reserved',
  'Technical Reading': 'text-available',
  'About BiblioDesk': 'text-primary',
};

export function FaqHubView({
  onNavigate,
  helpfulIds,
  onToggleHelpful,
}: FaqHubViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] =
    useState<FaqCategory>('All Questions');
  const [collapsedIds, setCollapsedIds] = useState<string[]>([]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === 'All Questions' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const jsonLdItems = useMemo(
    () =>
      filteredItems.map((item) => ({
        question: item.question,
        answer: item.answer,
      })),
    [filteredItems]
  );

  useFaqPageJsonLd(jsonLdItems);

  function toggleCollapse(id: string) {
    setCollapsedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-8 flex flex-col gap-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: { view: 'home' } },
          { label: 'FAQ & Answers' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Centered AEO Header */}
      <section className="text-center flex flex-col items-center gap-4 pb-8 border-b border-border">
        <p className="text-xs font-medium text-text-secondary tracking-wide">
          Answer-First Knowledge Base · Verified Editorial Q&amp;A
        </p>
        <h1 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.16] text-on-surface text-balance">
          Ask BiblioDesk — Direct Answers &amp; Reading FAQs
        </h1>
        <p className="text-base text-text-secondary max-w-2xl leading-relaxed">
          Concise, 40–60 word answers to high-intent questions on software architecture, book comparisons, and reading order.
        </p>

        {/* Live FAQ Search Bar */}
        <div className="relative w-full max-w-xl mt-2">
          <Search
            className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search reading questions"
            placeholder="Search a question, book title, or topic..."
            className="w-full h-12 pl-11 pr-4 rounded-[8px] bg-surface-card border border-border text-on-surface placeholder:text-text-secondary text-sm sm:text-[15px] focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Category Filter Buttons */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 pt-1"
          role="group"
          aria-label="Filter questions by category"
        >
          {FAQ_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-[8px] text-xs font-medium whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-border text-on-surface-subtle hover:border-border-strong hover:text-on-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Answer-First Q&A List */}
      <section
        itemScope
        itemType="https://schema.org/FAQPage"
        className="flex flex-col gap-4"
        aria-live="polite"
      >
        {filteredItems.length === 0 ? (
          <div className="bg-surface-card border border-border rounded-[12px] p-10 text-center flex flex-col items-center gap-3">
            <p className="font-headline text-lg font-semibold text-on-surface">
              No matching answers found
            </p>
            <p className="text-sm text-text-secondary max-w-md">
              Try clearing the search query or selecting All Questions to browse the complete FAQ index.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Questions');
              }}
              className="mt-1 px-4 py-2 rounded-[8px] bg-primary text-on-primary text-xs font-medium hover:bg-primary-hover cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isExpanded = !collapsedIds.includes(item.id);
            const isHelpful = helpfulIds.includes(item.id);
            const panelId = `${item.id}-answer`;
            const liveWordCount = countWords(item.answer);

            return (
              <article
                key={item.id}
                id={item.id}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className="bg-surface-card border border-border rounded-[12px] p-5 sm:p-6 flex flex-col gap-3 transition-colors hover:border-border-strong"
              >
                <button
                  type="button"
                  onClick={() => toggleCollapse(item.id)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="w-full text-left flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="flex flex-col gap-1">
                    <span
                      className={`text-xs font-medium ${CATEGORY_TEXT[item.category]}`}
                    >
                      {item.category}
                    </span>
                    <h2
                      itemProp="name"
                      className="font-headline text-lg sm:text-xl font-semibold leading-snug text-on-surface text-balance"
                    >
                      {item.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-text-secondary shrink-0 mt-1 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  hidden={!isExpanded}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                  className="flex flex-col gap-4"
                >
                  <p
                    itemProp="text"
                    className="text-[15px] leading-relaxed text-on-surface-subtle"
                  >
                    {item.answer}
                  </p>
                  <div className="pt-3.5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs text-text-secondary tabular-nums">
                      <span>{liveWordCount} words · Direct Answer</span>
                      <button
                        type="button"
                        onClick={() => onToggleHelpful(item.id)}
                        aria-pressed={isHelpful}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] border cursor-pointer transition-colors ${
                          isHelpful
                            ? 'bg-primary-container border-border-strong text-primary font-medium'
                            : 'bg-surface border-border text-text-secondary hover:text-on-surface'
                        }`}
                      >
                        <ThumbsUp
                          className={`w-3 h-3 ${isHelpful ? 'fill-primary' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{isHelpful ? 'Helpful' : 'Mark helpful'}</span>
                      </button>
                    </div>

                    <InternalLink
                      to={item.target}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </InternalLink>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>
    </main>
  );
}
