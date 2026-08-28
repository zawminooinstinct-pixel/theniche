import { useEffect } from 'react';

/**
 * Sets the document title and meta description for the current page,
 * restoring the previous values on unmount. The SPA has one static
 * index.html, so per-route routes need this to give each page its own
 * title/description for the browser tab and search results.
 */
export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${title} — TheNiche`;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDescription = metaDesc?.getAttribute('content') ?? null;
    if (description && metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDescription !== null) {
        metaDesc.setAttribute('content', prevDescription);
      }
    };
  }, [title, description]);
}
