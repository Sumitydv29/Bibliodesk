import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { BookReviewView } from './components/BookReviewView';
import { FaqHubView } from './components/FaqHubView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LlmsTxtModal } from './components/LlmsTxtModal';
import { ReadingGuideView } from './components/ReadingGuideView';
import { SearchResultsView } from './components/SearchResultsView';
import type { AppRoute } from './data/editorialData';
import { useEntityJsonLd } from './utils/entityJsonLd';
import { parseLocation, routeToHref } from './utils/routes';
import { useRouteSeo } from './utils/seo';

const BOOKMARKS_KEY = 'bibliodesk_bookmarks_v1';
const HELPFUL_KEY = 'bibliodesk_helpful_v1';

function readStoredList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x) => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseLocation());
  const [llmsModalOpen, setLlmsModalOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    typeof window !== 'undefined' ? readStoredList(BOOKMARKS_KEY) : []
  );
  const [helpfulIds, setHelpfulIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? readStoredList(HELPFUL_KEY) : []
  );

  useRouteSeo(route);
  useEntityJsonLd(route);

  useEffect(() => {
    function syncRouteFromUrl() {
      setRoute(parseLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('popstate', syncRouteFromUrl);
    window.addEventListener('hashchange', syncRouteFromUrl);
    return () => {
      window.removeEventListener('popstate', syncRouteFromUrl);
      window.removeEventListener('hashchange', syncRouteFromUrl);
    };
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextHref = routeToHref(nextRoute);
    const currentHref = `${window.location.pathname}${window.location.search}`;
    if (currentHref !== nextHref) {
      window.history.pushState(null, '', nextHref);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleBookmark = useCallback((slug: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug];
      try {
        window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  const toggleHelpful = useCallback((id: string) => {
    setHelpfulIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(HELPFUL_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header route={route} onNavigate={navigate} />

      {route.view === 'home' && (
        <HomeView
          onNavigate={navigate}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
        />
      )}

      {route.view === 'guides' && (
        <ReadingGuideView slug={route.slug} onNavigate={navigate} />
      )}

      {route.view === 'books' && (
        <BookReviewView
          slug={route.slug}
          onNavigate={navigate}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
        />
      )}

      {route.view === 'faq' && (
        <FaqHubView
          onNavigate={navigate}
          helpfulIds={helpfulIds}
          onToggleHelpful={toggleHelpful}
        />
      )}

      {route.view === 'about' && (
        <AboutView
          onNavigate={navigate}
          onOpenLlmsTxt={() => setLlmsModalOpen(true)}
        />
      )}

      {route.view === 'search' && (
        <SearchResultsView
          initialQuery={route.query}
          onNavigate={navigate}
        />
      )}

      <Footer
        onNavigate={navigate}
        onOpenLlmsTxt={() => setLlmsModalOpen(true)}
      />

      <LlmsTxtModal
        open={llmsModalOpen}
        onClose={() => setLlmsModalOpen(false)}
      />
    </div>
  );
}
