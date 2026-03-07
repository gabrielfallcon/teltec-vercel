'use client';
import { BannerStaticTag, ContentTag } from '@/components';
import styles from './policy-security.module.scss';
import { useTranslations } from 'next-intl';

function PolicySecurityComponent() {
  const t = useTranslations('PolicySecurity');
  return (
    <>
      <BannerStaticTag
        backgroundColor="#1947B8"
        title={t('banner.title')}
        description={t('banner.description')}
      />

      <ContentTag>
        <div className={styles.contentPolicy}>
          <p>{t('intro.p1')}</p>
          <p>{t('intro.p2')}</p>

          <p>{t('intro.p3')}</p>

          <ul>
            {t.raw('structureList').map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>{t('law.title')}</h3>

          <p>{t('law.p1')}</p>

          <p>{t('law.p2')}</p>

          <p>{t('law.p3')}</p>

          <h2>{t('section1.title')}</h2>

          <p>{t('section1.intro')}</p>

          <strong>{t('section1.providedTitle')}</strong>

          <p>{t('section1.p1')}</p>

          <p>{t('section1.p2')}</p>

          <p>{t('section1.p3')}</p>

          <p>{t('section1.p4')}</p>

          <h3>{t('rights.title')}</h3>

          <p>{t('rights.intro')}</p>

          <ul>
            {t.raw('rights.list').map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p>{t('rights.contact')}</p>

          <h2>{t('section2.title')}</h2>

          <p>{t('section2.intro')}</p>

          <h3>{t('section2.subtitle')}</h3>

          <p>{t('section2.info')}</p>

          <ul>
            {t.raw('section2.list').map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p>{t('section2.p2')}</p>

          <h3>{t('section2.subtitle2')}</h3>

          <p>{t('section2.p3')}</p>

          <p>{t('section2.p4')}</p>

          <h3>{t('section2.subtitle3')}</h3>

          <p>{t('section2.p5')}</p>

          <h2>{t('section3.title')}</h2>

          <p>{t('section3.p1')}</p>

          <p>{t('section3.p2')}</p>

          <p>{t('section3.p3')}</p>

          <h2>{t('section4.title')}</h2>

          <p>{t('section4.p1')}</p>

          <p>{t('section4.p2')}</p>

          <h2>{t('section5.title')}</h2>

          <p>{t('section5.p1')}</p>

          <p>{t('section5.p2')}</p>

          <h2>{t('section6.title')}</h2>

          <p>{t('section6.p1')}</p>

          <h2>{t('section7.title')}</h2>

          <p>{t('section7.p1')}</p>

          <p>{t('section7.p2')}</p>

          <h2>{t('section8.title')}</h2>

          <p>{t('section8.p1')}</p>

          <p>{t('section8.p2')}</p>

          <p>{t('section8.p3')}</p>
        </div>
      </ContentTag>
    </>
  );
}

export default PolicySecurityComponent;
