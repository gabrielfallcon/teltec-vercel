import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-content.module.scss';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';

type BannerContentProps = {
  title: string;
  buttonName: string;
  textColor: string;
  position: 'left' | 'center' | 'right';
  fontSize?: number;
};

const BannerContentComponent = ({
  title,
  buttonName,
  textColor,
  position,
}: BannerContentProps) => {
  const t = useTranslations('Home.sessionBanner.bannerPMS');

  return (
    <div
      className={clsx(
        styles.content,
        styles[`content--${position}`] // 🔥 chave do clean
      )}
      style={{ color: textColor }}
    >
      <span>{buttonName}</span>
      <h1>{title}</h1>

      <div className={styles.contentBtn}>
        <span className={styles.buttonBanner}>{t('button')}</span>
        <div className={styles.contentIcon}>
          <FiArrowRight size={18} color="#121212" />
        </div>
      </div>
    </div>
  );
};

export default BannerContentComponent;
