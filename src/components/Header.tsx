import { useEffect, useMemo, useRef, useState } from 'react';
import { BookMarked, Menu, Search, X } from 'lucide-react';
import {
  BOOK_REVIEWS,
  FAQ_ITEMS,
  READING_GUIDES,
  type AppRoute,
} from '../data/editorialData';
import { InternalLink } from './InternalLink';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

interface SearchSuggestion {
  id: string;
  group: 'Guide' | 'Review' | 'FAQ';
  title: string;
  subtitle: string;
  target: AppRoute;
}

export function Header({ route, onNavigate }: HeaderProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const suggestions = useMemo<SearchSuggestion[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const guideHits: SearchSuggestion[] = READING_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(trimmed) ||
        g.summary.toLowerCase().includes(trimmed) ||
        g.category.toLowerCase().includes(trimmed)
    ).map((g) => ({
      id: `g-${g.slug}`,
      group: 'Guide',
      title: g.title,
      subtitle: `${g.category} · ${g.readTime}`,
      target: { view: 'guides', slug: g.slug },
    }));

    const reviewHits: SearchSuggestion[] = BOOK_REVIEWS.filter(
      (b) =>
        b.title.toLowerCase().includes(trimmed) ||
        b.author.toLowerCase().includes(trimmed) ||
        b.category.toLowerCase().includes(trimmed)
    ).map((b) => ({
      id: `b-${b.slug}`,
      group: 'Review',
      title: b.shortTitle,
      subtitle: `${b.author} · ${b.rating.toFixed(1)} / 5`,
      target: { view: 'books', slug: b.slug },
    }));

    const faqHits: SearchSuggestion[] = FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(trimmed) ||
        f.answer.toLowerCase().includes(trimmed)
    ).map((f) => ({
      id: `f-${f.id}`,
      group: 'FAQ',
      title: f.question,
      subtitle: f.category,
      target: { view: 'faq' },
    }));

    return [...guideHits, ...reviewHits, ...faqHits].slice(0, 6);
  }, [query]);

  const navItems: { label: string; view: AppRoute['view']; target: AppRoute }[] = [
    { label: 'Home', view: 'home', target: { view: 'home' } },
    {
      label: 'Reading Guides',
      view: 'guides',
      target: { view: 'guides', slug: 'best-system-design-books-2027' },
    },
    {
      label: 'Book Reviews',
      view: 'books',
      target: { view: 'books', slug: 'clean-architecture' },
    },
    { label: 'FAQ & Answers', view: 'faq', target: { view: 'faq' } },
    { label: 'About', view: 'about', target: { view: 'about' } },
  ];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setIsOpen(false);
    setMobileMenuOpen(false);
    onNavigate({ view: 'search', query: trimmed });
  }

  return (
    <header className="h-16 bg-surface-card border-b border-border shrink-0 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <InternalLink
          to={{ view: 'home' }}
          onNavigate={onNavigate}
          onAfterClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap rounded-md focus-visible:outline-primary"
        >
          <span className="w-8 h-8 rounded-[8px] bg-primary text-on-primary flex items-center justify-center shrink-0">
            <BookMarked className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-headline text-lg font-semibold tracking-tight text-on-surface whitespace-nowrap">
            BiblioDesk
          </span>
        </InternalLink>

        {/* Zone 2: Primary Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const active = route.view === item.view;
            return (
              <InternalLink
                key={item.label}
                to={item.target}
                onNavigate={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-2 rounded-[8px] text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-primary-container text-primary'
                    : 'text-on-surface-subtle hover:bg-surface-subtle hover:text-on-surface'
                }`}
              >
                {item.label}
              </InternalLink>
            );
          })}
        </nav>

        {/* Zone 3: Top-Right Search Input + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div ref={searchContainerRef} className="relative hidden md:block w-56 lg:w-64">
            <form onSubmit={handleSearchSubmit}>
              <Search
                className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onFocus={() => setIsOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpen(true);
                }}
                aria-label="Search site"
                placeholder="Search reviews & guides..."
                className="w-full h-10 pl-9 pr-3 rounded-[8px] bg-surface border border-border text-on-surface placeholder:text-text-secondary text-sm focus:outline-none focus:border-primary transition-colors duration-150"
              />
            </form>

            {isOpen && query.trim().length > 0 && (
              <div
                role="listbox"
                aria-label="Search suggestions"
                className="absolute right-0 mt-2 w-80 bg-surface-card border border-border rounded-[10px] overflow-hidden shadow-lg z-40"
              >
                {suggestions.length > 0 ? (
                  <div className="divide-y divide-border">
                    {suggestions.map((item) => (
                      <InternalLink
                        key={item.id}
                        to={item.target}
                        onNavigate={onNavigate}
                        onAfterClick={() => {
                          setIsOpen(false);
                          setQuery('');
                          setMobileMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-surface-sidebar transition-colors flex flex-col gap-0.5"
                      >
                        <span className="text-[11px] font-medium text-primary">
                          {item.group}
                        </span>
                        <span className="text-sm font-medium text-on-surface leading-snug line-clamp-1">
                          {item.title}
                        </span>
                        <span className="text-xs text-text-secondary">
                          {item.subtitle}
                        </span>
                      </InternalLink>
                    ))}
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full px-4 py-2.5 text-xs font-semibold text-primary bg-surface-sidebar hover:bg-surface-subtle transition-colors cursor-pointer text-left"
                    >
                      Search all books and guides for &ldquo;{query.trim()}&rdquo;
                    </button>
                  </div>
                ) : (
                  <div className="px-4 py-4 text-sm text-text-secondary">
                    No matches found for &ldquo;{query.trim()}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-border bg-surface text-on-surface hover:bg-surface-subtle cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-card border-b border-border px-5 py-4 shadow-md">
          <form onSubmit={handleSearchSubmit} className="relative mb-3 md:hidden">
            <Search
              className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reviews & guides..."
              aria-label="Search reviews and guides"
              className="w-full h-11 pl-9 pr-3 rounded-[8px] bg-surface border border-border text-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary"
            />
          </form>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = route.view === item.view;
              return (
                <InternalLink
                  key={item.label}
                  to={item.target}
                  onNavigate={onNavigate}
                  onAfterClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary-container text-primary'
                      : 'text-on-surface-subtle hover:bg-surface-subtle'
                  }`}
                >
                  {item.label}
                </InternalLink>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
