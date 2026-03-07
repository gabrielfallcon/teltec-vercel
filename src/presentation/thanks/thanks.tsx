'use client';
import { useTranslations } from 'next-intl';
import styles from './thanks.module.scss';

function ThanksComponent() {
  const t = useTranslations('Thanks');
  return (
    <section className={styles.thanks}>
      <h2>{t('title')}</h2>
      <p>{t('info')}</p>
    </section>
  );
}

export default ThanksComponent;
