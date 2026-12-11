/* The Commons extras (Damora 2026-12-11).
   - The Skedda live scheduler loads only on desktops (over 1024 px), and only when the courts plate gets near the
     screen: on phones it cost ~4 MB of Skedda + Stripe (same rule as the live site's Home.tsx).
   - Clicks on Call and Book court go to the dataLayer with the live site's event names, so GTM counts them the same
     way after the port (click_to_call already exists; book_court_click is new). */
(() => {
  window.dataLayer = window.dataLayer || [];
  const box = document.querySelector('[data-skedda]');
  if (box && matchMedia('(min-width: 1025px)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const f = document.createElement('iframe');
      f.src = 'https://commons.skedda.com/booking?embedded=true';
      f.title = 'Book a court';
      f.allow = 'camera; autoplay; fullscreen; payment';
      f.loading = 'lazy';
      box.replaceChildren(f);
    }, { rootMargin: '600px 0px' });
    io.observe(box);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.hasAttribute('data-call')) window.dataLayer.push({ event: 'click_to_call', phone: '+14162545874', placement: a.closest('section, nav, header')?.getAttribute('aria-label') || 'page' });
    if (a.hasAttribute('data-book-court')) window.dataLayer.push({ event: 'book_court_click', placement: a.closest('section, nav, header')?.getAttribute('aria-label') || 'page' });
  });
})();
