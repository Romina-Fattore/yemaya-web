'use client';

import { useEffect } from 'react';

export default function ScrollEffects() {
  useEffect(() => {
    const header = document.querySelector('header');
    const revealItems = document.querySelectorAll('main > section > .container');
    const serviceCards = document.querySelectorAll('.services .service');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      return () => window.removeEventListener('scroll', updateHeader);
    }

    revealItems.forEach((item) => item.classList.add('reveal-item'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    revealItems.forEach((item) => observer.observe(item));

    serviceCards.forEach((card, index) => {
      card.classList.add('service-card-reveal');
      card.style.setProperty('--service-delay', `${index * 65}ms`);
    });
    const serviceObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        const delay = Number.parseInt(card.style.getPropertyValue('--service-delay'), 10) || 0;
        card.classList.add('is-visible');
        serviceObserver.unobserve(card);
        window.setTimeout(() => {
          card.classList.remove('service-card-reveal', 'is-visible');
          card.style.removeProperty('--service-delay');
        }, delay + 700);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
    serviceCards.forEach((card) => serviceObserver.observe(card));

    return () => {
      window.removeEventListener('scroll', updateHeader);
      observer.disconnect();
      serviceObserver.disconnect();
    };
  }, []);

  return null;
}
