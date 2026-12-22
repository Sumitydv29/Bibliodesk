import { BookMarked } from 'lucide-react';
import type { AppRoute } from '../data/editorialData';
import { InternalLink } from './InternalLink';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenLlmsTxt: () => void;
}

export function Footer({ onNavigate, onOpenLlmsTxt }: FooterProps) {
  return (
    <footer
      id="editorial-standards"
      className="bg-surface-sidebar border-t border-border py-8 shrink-0"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <InternalLink
            to={{ view: 'home' }}
            onNavigate={onNavigate}
            className="w-8 h-8 rounded-[8px] bg-primary text-on-primary flex items-center justify-center shrink-0"
            aria-label="BiblioDesk editorial homepage"
          >
            <BookMarked className="w-4 h-4" aria-hidden="true" />
          </InternalLink>
          <div className="flex flex-col">
            <span className="font-headline text-base font-semibold text-on-surface">
              BiblioDesk Editorial
            </span>
            <span className="text-[13px] text-text-secondary">
              Independent book reviews, reading guides, and structured answers.
            </span>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-on-surface-subtle"
        >
          <InternalLink
            to={{ view: 'guides', slug: 'best-system-design-books-2027' }}
            onNavigate={onNavigate}
            className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            System Design Reading Guides
          </InternalLink>
          <InternalLink
            to={{ view: 'books', slug: 'clean-architecture' }}
            onNavigate={onNavigate}
            className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            Clean Architecture Review
          </InternalLink>
          <InternalLink
            to={{ view: 'faq' }}
            onNavigate={onNavigate}
            className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            Software Architecture FAQs
          </InternalLink>
          <InternalLink
            to={{ view: 'about' }}
            onNavigate={onNavigate}
            className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            Editorial Standards
          </InternalLink>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-6 pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-text-secondary">
        <span>Machine-readable discovery &amp; crawler files</span>
        <nav
          aria-label="Crawler and discovery files"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono"
        >
          <a
            href="/robots.txt"
            className="hover:text-primary underline underline-offset-2 transition-colors whitespace-nowrap"
          >
            /robots.txt
          </a>
          <a
            href="/sitemap.xml"
            className="hover:text-primary underline underline-offset-2 transition-colors whitespace-nowrap"
          >
            /sitemap.xml
          </a>
          <a
            href="/llms.txt"
            className="hover:text-primary underline underline-offset-2 transition-colors whitespace-nowrap"
          >
            /llms.txt
          </a>
          <button
            type="button"
            onClick={onOpenLlmsTxt}
            className="font-sans text-text-secondary hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            Preview llms.txt
          </button>
        </nav>
      </div>
    </footer>
  );
}
