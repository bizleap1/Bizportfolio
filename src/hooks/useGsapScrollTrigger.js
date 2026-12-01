import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGsapScrollTrigger = () => {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const revealed = new WeakSet();

    const animateGroup = (elements, fromVars, toVars, stagger = 0) => {
      const toAnimate = elements.filter((el) => !revealed.has(el));
      if (toAnimate.length === 0) return;
      toAnimate.forEach((el) => revealed.add(el));
      gsap.fromTo(toAnimate, fromVars, {
        ...toVars,
        force3D: true,
        stagger: isMobile ? Math.min(stagger, 0.04) : stagger,
        clearProps: 'opacity,transform',
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;

          if (el.matches('#services')) {
            const cards = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cards,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
              0.06
            );
          } else if (el.matches('#branches')) {
            const cols = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cols,
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
              0.08
            );
          } else if (el.matches('#team')) {
            const cards = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cards,
              { opacity: 0, scale: 0.94, y: 20 },
              { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power2.out' },
              0.05
            );
          } else if (el.matches('#websites')) {
            const cards = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cards,
              { opacity: 0, y: 22 },
              { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
              0.04
            );
          } else if (el.matches('section h2, footer h2')) {
            animateGroup(
              [el],
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
            );
          }

          observer.unobserve(el);
        });
      },
      { threshold: 0.04, rootMargin: '100px 0px 100px 0px' }
    );

    const observeTargets = () => {
      document
        .querySelectorAll('section h2, footer h2, #services, #branches, #team, #websites')
        .forEach((t) => {
          if (!revealed.has(t)) observer.observe(t);
        });
    };

    observeTargets();

    // Watch for lazy-loaded Suspense sections mounting into DOM
    const mutationObserver = new MutationObserver(() => {
      observeTargets();
    });
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    // Desktop-only billboard parallax tilt (mobile skips continuous scroll scrub for zero jank)
    const ctx = gsap.context(() => {
      if (!isMobile) {
        const billboard = document.querySelector('#outdoor-media img');
        if (billboard) {
          gsap.fromTo(
            billboard,
            { rotateY: -6, rotateX: 3, scale: 0.97 },
            {
              rotateY: 0,
              rotateX: 0,
              scale: 1,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: '#outdoor-media',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.0,
              },
            }
          );
        }
      }
    });

    let refreshTimer;
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    resizeObserver.observe(document.body);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      observer.disconnect();
      ctx.revert();
    };
  }, []);
};

export default useGsapScrollTrigger;
