'use client';
import Image from 'next/image';
import { ContentTag } from '../content';
import styles from './newsletter.module.scss';
import { RDStationFormTag } from '../rdStationForm';
import { useTranslations } from 'next-intl';

function NewsletterComponent() {
  const t = useTranslations('Home.newsletter');

  return (
    <div id="contato" className={styles.newsletterWrapper}>
      <ContentTag>
        <div className={styles.contentNewsletter}>
          <div className={styles.descriptionNewsletter}>
            <h2>
              {t('title01')} <strong>{t('titleStrong')}</strong>, {t('title02')}
            </h2>
          </div>

          <RDStationFormTag formId="newsletter-340609437581d7b505af" />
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
