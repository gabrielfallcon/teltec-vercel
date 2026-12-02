'use client';
import { ContentTag } from '../content';
import styles from './newsletter.module.scss';
import { RDStationFormTag } from '../rdStationForm';
import { useTranslations } from 'next-intl';
import { useFormLocale } from '@/hooks/useFormLocale';

function NewsletterComponent({ fluid = false }: { fluid?: boolean }) {
  const t = useTranslations('Home.newsletter');
  const resultFormLocale = useFormLocale({
    en: 'newsletter-en-a86e244c476e15f4f2a3',
    pt: 'newsletter-340609437581d7b505af',
    es: 'newsletter-esp-004e315abbd57f6a3fd6',
  });

  return (
    <div id="contato" className={styles.newsletterWrapper}>
      <svg className={styles.sectionLink} viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0v28h320l40 28h180l40-28h250l40 28h170l40-28h120V0"/><circle cx="360" cy="56" r="4"/><circle cx="870" cy="56" r="4"/></svg>
      <svg className={styles.worldMap} viewBox="0 0 1200 520" aria-hidden="true">
        <defs><pattern id="newsletter-map-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.2" cy="2.2" r="1.65" fill="#b9f3ff"/></pattern></defs>
        <g fill="url(#newsletter-map-dots)">
          <path d="m117 111 34-32 46-10 25-24 63 8 26 25 48 9 26 31-19 31-41 7-13 22-32 4-15 37-27 19-20 42-24-6-13-30-33-12-7-28-29-16-7-37-30-14-11-26Zm190 158 34 15 25 33-10 34-23 23-6 49-18 43-19-10-7-43-18-27 1-42-17-23 7-30 25-22 16-20Z"/>
          <path d="m485 102 28-19 40 8 16 21-18 20-34-1-18 17-24-11 3-20-17-7 9-15Zm63 57 41-29 62 4 28-18 77 11 44-10 60 24 57-9 50 22 41-3 35 35-17 27-44 5-28 31-42-5-22 24-47 4-26 31-35-13-22-30-39 4-25-26-36 7-30-18-41 3-17-25-28-3-20-25-35-3-18-23 11-30Zm-28 54 34 2 25 25 6 37-22 22-11 43-28 28-18-22-2-42-16-27 8-35 23-31Zm228 105 35-14 42 11 24 29-19 27-42 7-34-22-6-25Zm151 57 29-11 34 13 9 25-33 14-34-11-12-17Z"/>
          <path d="m359 96 19-23 32-9 19 15-7 20-30 11-25-3-8-11Z"/>
        </g>
        <g className={styles.mapRoutes} fill="none"><path d="M160 218c170-89 305 42 450-21s238-56 419 22"/><path d="M355 323c165-75 322-66 498 8"/></g>
        <g className={styles.mapNodes}><circle cx="160" cy="218" r="4"/><circle cx="610" cy="197" r="4"/><circle cx="1029" cy="219" r="4"/><circle cx="355" cy="323" r="4"/><circle cx="853" cy="331" r="4"/></g>
      </svg>
      <ContentTag fluid={fluid}>
        <div className={styles.contentNewsletter}>
          <div className={styles.descriptionNewsletter}>
            <h2>
              {t('title01')} <strong>{t('titleStrong')}</strong>, {t('title02')}
            </h2>
          </div>

          <RDStationFormTag formId={resultFormLocale} />
        </div>
      </ContentTag>

    </div>
  );
}

export default NewsletterComponent;
