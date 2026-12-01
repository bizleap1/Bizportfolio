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

    const revealed = new WeakSet();

    const animateGroup = (elements, fromVars, toVars, stagger = 0) => {
      const toAnimate = elements.filter((el) => !revealed.has(el));
      if (toAnimate.length === 0) return;
      toAnimate.forEach((el) => revealed.add(el));
      gsap.fromTo(toAnimate, fromVars, {
        ...toVars,
        stagger,
        clearProps: 'opacity,transform',
      });
    };

    // Reveal groups safely using IntersectionObserver so no section/cards ever stay stuck at opacity: 0
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;

          if (el.matches('#services')) {
            const cards = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cards,
              { opacity: 0, y: 36 },
              { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
              0.08
            );
          } else if (el.matches('#branches')) {
            const cols = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cols,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
              0.12
            );
          } else if (el.matches('#team')) {
            const cards = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cards,
              { opacity: 0, scale: 0.9, y: 24 },
              { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.2)' },
              0.04
            );
          } else if (el.matches('#websites')) {
            const cards = Array.from(el.querySelectorAll('.group'));
            animateGroup(
              cards,
              { opacity: 0, y: 32 },
              { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
              0.06
            );
          } else if (el.matches('section h2, footer h2')) {
            animateGroup(
              [el],
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
            );
          }

          observer.unobserve(el);
        });
      },
      { threshold: 0.05, rootMargin: '80px 0px 80px 0px' }
    );

    const targets = document.querySelectorAll(
      'section h2, footer h2, #services, #branches, #team, #websites'
    );
    targets.forEach((t) => observer.observe(t));

    // Scrub parallax for billboard & ScrollTrigger refresh on document size changes
    const ctx = gsap.context(() => {
      const billboard = document.querySelector('#outdoor-media img');
      if (billboard) {
        gsap.fromTo(
          billboard,
          { rotateY: -8, rotateX: 4, scale: 0.96 },
          {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#outdoor-media',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
    });

    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(document.body);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      resizeObserver.disconnect();
      observer.disconnect();
      ctx.revert();
    };
  }, []);
};

export default useGsapScrollTrigger;
