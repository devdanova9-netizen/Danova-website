import { useEffect, useRef, useState } from 'react';

/**
 * Initializes global scroll-reveal observer for elements with .danova-reveal
 */
export function useGlobalScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealAll = (root: ParentNode = document) => {
      root.querySelectorAll('.danova-reveal:not(.is-revealed)').forEach((el) => {
        el.classList.add('is-revealed');
      });
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
      const mo = new MutationObserver(() => revealAll());
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const observeUnrevealed = (node: ParentNode | Element) => {
      if (node instanceof Element && node.matches('.danova-reveal:not(.is-revealed)')) {
        observer.observe(node);
      }
      if ('querySelectorAll' in node) {
        node.querySelectorAll('.danova-reveal:not(.is-revealed)').forEach((el) => {
          observer.observe(el);
        });
      }
    };

    observeUnrevealed(document);

    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            observeUnrevealed(node);
          }
        });
      }
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);
}

/**
 * Hook for individual element reveal
 */
export function useRevealElement<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, isRevealed };
}
