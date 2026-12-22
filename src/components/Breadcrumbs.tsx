import { ChevronRight } from 'lucide-react';
import type { AppRoute } from '../data/editorialData';
import { InternalLink } from './InternalLink';

export interface BreadcrumbItem {
  label: string;
  to?: AppRoute;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (route: AppRoute) => void;
}

export function Breadcrumbs({ items, onNavigate }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs font-medium text-text-secondary">
      <ol
        itemScope
        itemType="https://schema.org/BreadcrumbList"
        className="flex flex-wrap items-center gap-1.5"
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li
              key={`${item.label}-${idx}`}
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
              className="inline-flex items-center gap-1.5"
            >
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-border-strong shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast || !item.to ? (
                <span
                  itemProp="name"
                  aria-current="page"
                  className="text-on-surface"
                >
                  {item.label}
                </span>
              ) : (
                <InternalLink
                  to={item.to}
                  onNavigate={onNavigate}
                  itemProp="item"
                  className="hover:text-primary transition-colors underline-offset-2 hover:underline"
                >
                  <span itemProp="name">{item.label}</span>
                </InternalLink>
              )}
              <meta itemProp="position" content={String(idx + 1)} />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
