import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import type { AppRoute } from '../data/editorialData';
import { routeToHref } from '../utils/routes';

interface InternalLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  to: AppRoute;
  onNavigate: (route: AppRoute) => void;
  children: ReactNode;
  onAfterClick?: () => void;
}

export function InternalLink({
  to,
  onNavigate,
  children,
  onAfterClick,
  ...rest
}: InternalLinkProps) {
  const href = routeToHref(to);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      rest.target === '_blank'
    ) {
      return;
    }
    event.preventDefault();
    onAfterClick?.();
    onNavigate(to);
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
