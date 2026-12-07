let observer: IntersectionObserver | null = null;

/**
 * Observes every `.reveal` element that has not been revealed yet and adds
 * the `revealed` class when it scrolls into view. Safe to call repeatedly:
 * a single shared observer is reused.
 */
export function initRevealObserver(): void {
  if (typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal').forEach((el: Element) => el.classList.add('revealed'));
    return;
  }

  observer ??= new IntersectionObserver(
    (entries: Array<IntersectionObserverEntry>) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal:not(.revealed)').forEach((el: Element) => observer?.observe(el));
}
