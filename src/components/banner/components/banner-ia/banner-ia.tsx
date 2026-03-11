import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-ia.module.scss';
import { useTranslations } from 'next-intl';

function BannerIAComponent() {
  const t = useTranslations('Home.sessionBanner.bannerIA');
  return (
    <div className={styles.bannerContentCSM}>
      <span>{t('subtitle')}</span>
      <h1>{t('title')}</h1>

      <div className={styles.contentBtn}>
        <span className={styles.buttonBannerCMS}>{t('button')}</span>
        <div className={styles.contentIcon}>
          <FiArrowRight size={18} color="#121212" />
        </div>
      </div>
    </div>
  );
}

export default BannerIAComponent;
