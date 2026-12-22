import { ArrowRight } from 'lucide-react';
import {
  EDITORIAL_STANDARDS,
  type AppRoute,
} from '../data/editorialData';
import { Breadcrumbs } from './Breadcrumbs';
import { InternalLink } from './InternalLink';

interface AboutViewProps {
  onNavigate: (route: AppRoute) => void;
  onOpenLlmsTxt: () => void;
}

export function AboutView({ onNavigate, onOpenLlmsTxt }: AboutViewProps) {
  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-8 flex flex-col gap-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: { view: 'home' } },
          { label: 'Editorial Standards' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="pb-8 border-b border-border flex flex-col gap-3 max-w-3xl">
        <p className="text-xs font-medium text-text-secondary tracking-wide">
          Editorial Charter · Updated December 2026
        </p>
        <h1 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight text-on-surface text-balance">
          Independent Reviews Built for Practicing Readers
        </h1>
        <p className="text-base leading-relaxed text-on-surface-subtle">
          BiblioDesk exists to answer one practical question before you invest twenty hours in a book: is this volume worth reading at your current stage, and what should you read next?
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {EDITORIAL_STANDARDS.map((item) => (
          <article
            key={item.index}
            className="bg-surface-card border border-border rounded-[12px] p-6 flex flex-col gap-2"
          >
            <span className="font-mono text-xs text-primary font-medium tabular-nums">
              {item.index}.
            </span>
            <h2 className="font-headline text-xl font-semibold text-on-surface">
              {item.title}
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-subtle">
              {item.description}
            </p>
          </article>
        ))}
      </section>

      <section className="bg-surface-sidebar border border-border rounded-[12px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <h2 className="font-headline text-xl font-semibold text-on-surface">
            Explore the Structured Index
          </h2>
          <p className="text-sm text-on-surface-subtle">
            Every guide and book review cross-links cleanly with our FAQ Hub and plain-text manifest for fast citation and offline reading.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <InternalLink
            to={{ view: 'faq' }}
            onNavigate={onNavigate}
            className="px-4 py-2.5 rounded-[8px] bg-primary text-on-primary text-xs font-medium hover:bg-primary-hover inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Explore software architecture FAQs</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </InternalLink>
          <button
            type="button"
            onClick={onOpenLlmsTxt}
            className="px-4 py-2.5 rounded-[8px] bg-surface-card border border-border text-on-surface text-xs font-mono font-medium hover:border-border-strong whitespace-nowrap cursor-pointer"
          >
            View llms.txt
          </button>
        </div>
      </section>
    </main>
  );
}
