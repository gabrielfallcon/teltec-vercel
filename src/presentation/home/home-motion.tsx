'use client';

import { useEffect, useRef } from 'react';
import styles from './home-motion.module.scss';

const revealTargets = [
  'h1', 'h2', 'h3', 'p',
  '[class*="serviceCard"]',
  '[class*="clientLogo"]',
  '[class*="itemBusiness"]',
  '[class*="valueItem"]',
  '[class*="richArticle"]',
  '[class*="postBlog"]',
  '[class*="contentNewsletter"]',
  '[class*="articleImage"]',
  '[class*="listLinkUtils"]',
  '[class*="listContacts"]',
  '[class*="listButtons"]',
  '[class*="copyright"]',
];

export default function HomeMotion() {
  const anchorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const home = anchorRef.current?.parentElement;
    if (!home) return;

    const sections = Array.from(home.children).filter((child): child is HTMLElement =>
      child instanceof HTMLElement && (child.tagName === 'SECTION' || child.id === 'contato'),
    );
    const footer = document.querySelector('footer');
    if (footer instanceof HTMLElement) sections.push(footer);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add(styles.motionVisible);
        observer.unobserve(target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    sections.forEach((section) => {
      section.dataset.spadeMotionSection = '';
      section.classList.add(styles.motionSection);
      section.querySelectorAll(revealTargets.join(',')).forEach((element, index) => {
        if (!(element instanceof HTMLElement)) return;
        // Service cards have their own scroll-driven reveal in ServiceOrbit.
        // Keep them out of this global reveal so it cannot force opacity to 1.
        if (element.matches('[data-service]')) return;
        if (element.matches('p') && element.closest('[class*="valueItem"]')) return;
        element.dataset.spadeMotionItem = '';
        element.classList.add(styles.motionItem);
        element.style.setProperty('--spade-motion-order', `${Math.min(index, 8)}`);
      });
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return <span ref={anchorRef} className={styles.motionAnchor} aria-hidden="true" />;
}
