'use client';
import Image from 'next/image';
import { ContentTag } from '../content';
import styles from './newsletter.module.scss';
import { RDStationFormTag } from '../rdStationForm';
import { useTranslations } from 'next-intl';
import { useFormLocale } from '@/hooks/useFormLocale';

function NewsletterComponent() {
  const t = useTranslations('Home.newsletter');
  const resultFormLocale = useFormLocale({
    en: 'newsletter-en-a86e244c476e15f4f2a3',
    pt: 'newsletter-340609437581d7b505af',
    es: 'newsletter-esp-004e315abbd57f6a3fd6',
  });

  return (
    <div id="contato" className={styles.newsletterWrapper}>
      <ContentTag>
        <div className={styles.contentNewsletter}>
          <div className={styles.descriptionNewsletter}>
            <h2>
              {t('title01')} <strong>{t('titleStrong')}</strong>, {t('title02')}
            </h2>
          </div>

          <RDStationFormTag formId={resultFormLocale} />
        </div>
      </ContentTag>

      <Image
        alt="animation"
        src="/assets/png/branding-gray-form.png"
        width={626}
        height={438}
        className={styles.imgBrandingForm}
      />
    </div>
  );
}

export default NewsletterComponent;
