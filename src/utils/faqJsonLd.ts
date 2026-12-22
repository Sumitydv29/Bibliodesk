import { useEffect } from 'react';

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

const SCRIPT_ID = 'bibliodesk-faq-jsonld';

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function buildFaqPageJsonLd(items: FaqSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function useFaqPageJsonLd(items: FaqSchemaItem[]) {
  useEffect(() => {
    const existing = document.getElementById(SCRIPT_ID);

    if (items.length === 0) {
      existing?.remove();
      return;
    }

    const script =
      (existing as HTMLScriptElement | null) ?? document.createElement('script');
    script.id = SCRIPT_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(buildFaqPageJsonLd(items), null, 2);

    if (!existing) {
      document.head.appendChild(script);
    }

    return () => {
      const node = document.getElementById(SCRIPT_ID);
      node?.remove();
    };
  }, [items]);
}
