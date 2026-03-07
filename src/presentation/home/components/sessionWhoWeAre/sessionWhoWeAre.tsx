'use client';

import { ContentTag, Tag } from '@/components';
// import Image from 'next/image';
import styles from './sessionWhoWeAre.module.scss';
import {
  useMotionValue,
  useTransform,
  useInView,
  animate,
  motion,
} from 'framer-motion';
import { useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';

function CountUp({ to }: { to: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.floor(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, {
        duration: 2,
        ease: 'easeOut',
      });

      return controls.stop;
    } else {
      count.set(0); // reset ao sair da tela
    }
  }, [isInView, to, count]);

  return (
    <h4 ref={ref}>
      +<motion.strong>{rounded}</motion.strong>
    </h4>
  );
}

interface ClientProps {
  path: string;
  title: string;
  info: string;
  numbers: number;
}

function SessionWhoWeAreComponent() {
  const t = useTranslations('Home');

  const clientList: ClientProps[] = [
    {
      title: t('whoWeAre.clientNumbersList.item01.title'),
      info: t('whoWeAre.clientNumbersList.item01.description'),
      numbers: 1000,
      path: '/assets/png/users.png',
    },
    {
      title: t('whoWeAre.clientNumbersList.item02.title'),
      info: t('whoWeAre.clientNumbersList.item02.description'),
      numbers: 180000,
      path: '/assets/png/mouse-pointer-click.png',
    },
    {
      title: t('whoWeAre.clientNumbersList.item03.title'),
      info: t('whoWeAre.clientNumbersList.item03.description'),
      numbers: 400,
      path: '/assets/png/rocket.png',
    },
  ];

  return (
    <section className={styles.sessionWhoWeAre}>
      <ContentTag>
        <div className={styles.contentPartOne}>
          <div className={styles.contentDescription}>
            <Tag>{t('whoWeAre.tag')}</Tag>

            <h2>
              {t('whoWeAre.title')} <strong>{t('whoWeAre.titleStrong')}</strong>
            </h2>

            <p>{t('whoWeAre.description01')}</p>

            <p>{t('whoWeAre.description02')}</p>
          </div>

          <ul className={styles.listBusinessResult}>
            {clientList.map((client, index) => (
              <li className={styles.itemBusiness} key={index}>
                <img alt={client.title} src={client.path} />

                <div className={styles.boxText}>
                  <span>{client.title}</span>

                  <CountUp to={client.numbers} />

                  <p>{client.info}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.contentValues}>
          <p className={styles.info}>{t('whoWeAre.contentValues.info')}</p>

          <h3 className={styles.subtitle}>
            {t('whoWeAre.contentValues.subtitle')}
          </h3>

          <ul className={styles.listValues}>
            <li className={styles.valueItem}>
              <span>{t('whoWeAre.listValues.item01.title')}</span>

              <p>{t('whoWeAre.listValues.item01.description')}</p>
            </li>
            <li className={styles.valueItem}>
              <span>{t('whoWeAre.listValues.item02.title')}</span>

              <p>{t('whoWeAre.listValues.item02.description')}</p>
            </li>
            <li className={styles.valueItem}>
              <span>{t('whoWeAre.listValues.item03.title')}</span>

              <p>{t('whoWeAre.listValues.item03.description')}</p>
            </li>
            <li className={styles.valueItem}>
              <span>{t('whoWeAre.listValues.item04.title')}</span>

              <p>{t('whoWeAre.listValues.item04.description')}</p>
            </li>
          </ul>
        </div>
      </ContentTag>
    </section>
  );
}

export default SessionWhoWeAreComponent;
