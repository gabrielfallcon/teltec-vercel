import { useTranslations } from 'next-intl';
import styles from './banner.module.scss';

function BannerWorkComponent() {
  const t = useTranslations('Careers');
  return (
    <section className={styles.contentBanner}>
      <div className={styles.contentText}>
        <h2>
          {t('hero')} <strong>{t('heroStrong')}</strong>{' '}
        </h2>
      </div>
    </section>
  );
}

export default BannerWorkComponent;
