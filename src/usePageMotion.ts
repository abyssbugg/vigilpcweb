import { useEffect, useRef } from 'react';

export default function usePageMotion() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const groups = root.querySelectorAll('.section-heading, .feature-card, .steps article, .engineering-section > div, .faq-section > div, .comparison-scroll, .reviews-section > div, .requirements-card, .requirements-disclaimer, .release-preview, .download-section, .site-footer');
    const ambient = root.querySelectorAll('.preview-scene, .download-section');
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    const visibility = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('motion-visible', entry.isIntersecting && !document.hidden));
    });
    const update = () => {
      reveal.disconnect();
      groups.forEach((element, index) => {
        element.classList.toggle('scroll-reveal', !preference.matches);
        (element as HTMLElement).style.setProperty('--reveal-delay', `${index % 3 * 70}ms`);
        if (!preference.matches) reveal.observe(element);
      });
      root.classList.toggle('motion-enabled', !preference.matches);
    };
    const onVisibility = () => {
      visibility.disconnect();
      ambient.forEach(element => {
        element.classList.remove('motion-visible');
        if (!document.hidden) visibility.observe(element);
      });
    };
    update();
    onVisibility();
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      reveal.disconnect();
      visibility.disconnect();
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  return ref;
}
