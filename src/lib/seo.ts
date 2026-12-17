import { useEffect } from 'react';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Keeps title, description, social tags and optional JSON-LD in sync per page. */
export function usePageMeta(title: string, description: string, jsonLd?: Record<string, unknown> | null): void {
  const json = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    const existing = document.getElementById('gp-page-jsonld');
    if (existing) existing.remove();
    if (json) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'gp-page-jsonld';
      script.textContent = json;
      document.head.appendChild(script);
    }
    return () => {
      const node = document.getElementById('gp-page-jsonld');
      if (node) node.remove();
    };
  }, [title, description, json]);
}
