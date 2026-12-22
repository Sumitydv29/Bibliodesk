import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Zap } from 'lucide-react';
import {
  READING_GUIDES,
  type AppRoute,
  type ReadingGuide,
} from '../data/editorialData';
import { Breadcrumbs } from './Breadcrumbs';
import { EditorialImage } from './EditorialImage';
import { InternalLink } from './InternalLink';

interface ReadingGuideViewProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

const DIFFICULTY_TEXT: Record<'Beginner' | 'Intermediate' | 'Advanced', string> = {
  Beginner: 'text-available font-medium',
  Intermediate: 'text-on-surface-subtle font-medium',
  Advanced: 'text-reserved font-medium',
};

export function ReadingGuideView({ slug, onNavigate }: ReadingGuideViewProps) {
  const guide: ReadingGuide =
    READING_GUIDES.find((g) => g.slug === slug) ?? READING_GUIDES[0];

  const [activeSectionId, setActiveSectionId] = useState<string>('tldr');
  const [readProgress, setReadProgress] = useState<number>(0);

  useEffect(() => {
    setActiveSectionId('tldr');
    setReadProgress(0);
  }, [guide.slug]);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }

      const sectionIds = [
        'tldr',
        'comparison-table',
        ...guide.sections.map((s) => s.id),
        'external-references',
        'related-guides',
      ];
      let current = 'tldr';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveSectionId(current);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [guide.sections]);

  function scrollToSection(id: string) {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const tocEntries = [
    { id: 'tldr', label: 'Quick Answer / TL;DR' },
    { id: 'comparison-table', label: 'Side-by-Side Comparison' },
    ...guide.sections.map((s) => ({ id: s.id, label: s.tocLabel })),
    { id: 'external-references', label: 'Official References' },
    { id: 'related-guides', label: 'Related Guides & FAQs' },
  ];

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-8">
      {/* Breadcrumb + Guide Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: { view: 'home' } },
            {
              label: 'Reading Guides',
              to: { view: 'guides', slug: 'best-system-design-books-2027' },
            },
            { label: guide.shortTitle },
          ]}
          onNavigate={onNavigate}
        />

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="navigation"
          aria-label="Switch reading guide"
        >
          {READING_GUIDES.map((item) => {
            const active = item.slug === guide.slug;
            return (
              <InternalLink
                key={item.slug}
                to={{ view: 'guides', slug: item.slug }}
                onNavigate={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-border text-on-surface-subtle hover:border-border-strong'
                }`}
              >
                {item.category}
              </InternalLink>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
        {/* Sticky Left Table of Contents ("On This Page") */}
        <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 bg-surface-sidebar border border-border rounded-[12px] p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-text-secondary tracking-wide">
              On This Page
            </span>
            <span className="text-[11px] font-mono text-text-secondary tabular-nums">
              {Math.round(readProgress)}%
            </span>
          </div>
          <div className="w-full h-1 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-[width] duration-150"
              style={{ width: `${readProgress}%` }}
            />
          </div>
          <nav aria-label="Table of contents" className="flex flex-col gap-1">
            {tocEntries.map((entry) => {
              const active = activeSectionId === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => scrollToSection(entry.id)}
                  className={`w-full text-left px-3 py-2 rounded-[6px] text-[13px] font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-primary-container text-primary'
                      : 'text-on-surface-subtle hover:bg-surface-subtle hover:text-on-surface'
                  }`}
                >
                  {entry.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Readable Main Article Column */}
        <article className="flex-1 min-w-0 max-w-3xl flex flex-col gap-8">
          {/* Article Header & Author Byline */}
          <header className="flex flex-col gap-4 pb-6 border-b border-border">
            <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary tabular-nums">
              <span className="font-medium text-primary">Reading Guide</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-available">
                Last Updated: {guide.updatedAt}
              </span>
              <span aria-hidden="true">·</span>
              <span>{guide.readTime}</span>
            </div>

            <h1 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-on-surface text-balance">
              {guide.title}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              {guide.author.avatarUrl ? (
                <EditorialImage
                  src={guide.author.avatarUrl}
                  alt={`${guide.author.name}, ${guide.author.role}, portrait in a sunlit library study`}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  fallbackLabel={guide.author.initials}
                  className="w-11 h-11 aspect-square rounded-full object-cover border border-border shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-primary-container text-primary border border-border flex items-center justify-center font-headline font-semibold text-sm shrink-0">
                  {guide.author.initials}
                </div>
              )}
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-on-surface">
                  {guide.author.name}
                </span>
                <span className="text-[13px] text-text-secondary">
                  {guide.author.role} · {guide.author.credentials}
                </span>
              </div>
            </div>
          </header>

          {/* Hero Photo */}
          <figure className="flex flex-col gap-2">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-border bg-surface-subtle">
              <EditorialImage
                src={guide.imageUrl}
                alt={guide.imageAlt}
                width={1376}
                height={768}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                fallbackLabel={guide.category}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-text-secondary italic">
              {guide.imageCaption}
            </figcaption>
          </figure>

          {/* Quick Answer / TL;DR Summary Box */}
          <section
            id="tldr"
            className="scroll-mt-24 bg-surface-card border border-border rounded-[12px] p-6 flex flex-col gap-3"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
                <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Quick Answer / TL;DR</span>
              </div>
              <h2 className="font-headline text-xl font-semibold text-on-surface text-balance">
                {guide.tldrHeading}
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-on-surface-subtle">
              {guide.tldr}
            </p>
            <ol className="list-decimal list-inside flex flex-col gap-1.5 pt-2 border-t border-border text-sm text-on-surface-subtle">
              {guide.tldrSteps.map((step) => (
                <li key={step.label} className="leading-relaxed">
                  <strong className="font-semibold text-on-surface">
                    {step.label}:
                  </strong>{' '}
                  {step.detail}
                </li>
              ))}
            </ol>
          </section>

          {/* Side-by-Side Comparison Table */}
          <section id="comparison-table" className="scroll-mt-24 flex flex-col gap-3">
            <h2 className="font-headline text-2xl font-semibold text-on-surface">
              {guide.comparisonTitle}
            </h2>
            <div className="bg-surface-card border border-border rounded-[12px] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead className="bg-surface-sidebar border-b border-border">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-xs font-semibold text-on-surface">
                      Title
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-semibold text-on-surface">
                      Best For
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-semibold text-on-surface">
                      Difficulty
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-semibold text-on-surface">
                      Key Focus
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-semibold text-on-surface">
                      Full Review / FAQ
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {guide.comparisonRows.map((row) => (
                    <tr key={row.title}>
                      <td className="px-4 py-3.5 text-sm font-medium text-on-surface">
                        {row.title}
                      </td>
                      <td className="px-4 py-3.5 text-[13px] text-on-surface-subtle">
                        {row.bestFor}
                      </td>
                      <td className={`px-4 py-3.5 text-[13px] ${DIFFICULTY_TEXT[row.difficulty]}`}>
                        {row.difficulty}
                      </td>
                      <td className="px-4 py-3.5 text-[13px] text-on-surface-subtle">
                        {row.keyFocus}
                      </td>
                      <td className="px-4 py-3.5">
                        <InternalLink
                          to={row.target}
                          onNavigate={onNavigate}
                          className="text-xs font-semibold text-primary hover:text-primary-hover underline underline-offset-2"
                        >
                          {row.linkLabel}
                        </InternalLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Long-Form Editorial Chapters */}
          {guide.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 flex flex-col gap-3"
            >
              <h2 className="font-headline text-2xl font-semibold text-on-surface text-balance">
                {section.heading}
              </h2>
              {section.body.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.7] text-on-surface-subtle"
                >
                  {paragraph}
                </p>
              ))}
              {section.calloutLink && (
                <p className="text-[15px] leading-[1.7] text-on-surface-subtle">
                  {section.calloutLink.prefix}
                  <InternalLink
                    to={section.calloutLink.target}
                    onNavigate={onNavigate}
                    className="text-primary hover:text-primary-hover underline underline-offset-2 font-medium"
                  >
                    {section.calloutLink.label}
                  </InternalLink>
                  {section.calloutLink.suffix}
                </p>
              )}
            </section>
          ))}

          {/* Outbound Authority Citations (E-E-A-T & GEO) */}
          <section
            id="external-references"
            className="scroll-mt-24 pt-6 border-t border-border flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Official Publisher &amp; Author References
              </h2>
              <p className="text-xs text-text-secondary">
                Primary external sources verified for edition currency and technical accuracy.
              </p>
            </div>
            <ul className="divide-y divide-border bg-surface-card border border-border rounded-[12px] overflow-hidden">
              {guide.externalReferences.map((ref) => (
                <li key={ref.url} className="p-4 sm:px-5 flex flex-col gap-1">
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
                  <p className="text-xs text-on-surface-subtle">
                    {ref.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Related Guides Strip */}
          <section
            id="related-guides"
            className="scroll-mt-24 pt-6 border-t border-border flex flex-col gap-4"
          >
            <h2 className="font-headline text-xl font-semibold text-on-surface">
              Related Guides &amp; Answers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              {guide.relatedLinks.map((link) => (
                <InternalLink
                  key={link.title}
                  to={link.target}
                  onNavigate={onNavigate}
                  className="text-left bg-surface-card border border-border rounded-[12px] p-5 flex flex-col justify-between gap-4 hover:border-border-strong transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-primary">
                      {link.kicker}
                    </span>
                    <h3 className="font-headline text-base font-semibold text-on-surface leading-snug">
                      {link.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <span>{link.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </span>
                </InternalLink>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
