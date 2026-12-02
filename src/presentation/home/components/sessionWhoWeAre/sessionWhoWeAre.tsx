'use client';

import { ContentTag, Tag } from '@/components';
import styles from './sessionWhoWeAre.module.scss';
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaHandshake, FaShieldHalved, FaRoute, FaPeopleGroup } from 'react-icons/fa6';

function CountUp({ to, locale }: { to: number; locale: string }) {
  const count = useMotionValue(0);
  const formatted = useTransform(count, latest => new Intl.NumberFormat(locale).format(Math.floor(latest)));
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.5, once: true });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, to, { duration: 2.2, ease: 'easeOut' });
    return controls.stop;
  }, [count, isInView, to]);

  return (
    <div ref={ref} className={styles.metricNumber}>
      <span>+</span>
      <motion.strong>{formatted}</motion.strong>
    </div>
  );
}

function HighlightedCopy({ text, phrases }: { text: string; phrases: string[] }) {
  const lowerText = text.toLocaleLowerCase();
  const matches = phrases
    .map(phrase => ({ phrase, start: lowerText.indexOf(phrase.toLocaleLowerCase()) }))
    .filter(match => match.start >= 0)
    .sort((a, b) => a.start - b.start);

  let cursor = 0;
  const parts = matches.flatMap((match, index) => {
    if (match.start < cursor) return [];
    const before = text.slice(cursor, match.start);
    const end = match.start + match.phrase.length;
    cursor = end;
    return [
      before,
      <motion.mark
        className={styles.markerText}
        key={`${match.start}-${match.phrase}`}
        initial={{ backgroundSize: '0% 100%' }}
        whileInView={{ backgroundSize: '100% 100%' }}
        viewport={{ once: true, amount: .9 }}
        transition={{ duration: .8, delay: index * .16, ease: 'easeOut' }}
      >
        {text.slice(match.start, end)}
      </motion.mark>,
    ];
  });

  return <>{parts}{text.slice(cursor)}</>;
}

function SessionWhoWeAreComponent() {
  const t = useTranslations('Home');
  const tHeader = useTranslations('Header');
  const locale = useLocale();
  const highlightPhrases = locale === 'pt'
    ? [
      ['transformação digital', 'soluções sob medida'],
      ['relações duradouras', 'negócios mais ágeis'],
    ]
    : locale === 'es'
      ? [
        ['transformación digital', 'soluciones a medida'],
        ['relaciones duraderas', 'más ágiles'],
      ]
      : [
        ['digital transformation', 'AI-driven enterprise solutions'],
        ['long-term partnerships', 'measurable business impact'],
      ];

  const clientList = [
    {
      title: t('whoWeAre.clientNumbersList.item01.title'),
      info: t('whoWeAre.clientNumbersList.item01.description'),
      numbers: 1000,
    },
    {
      title: t('whoWeAre.clientNumbersList.item02.title'),
      info: t('whoWeAre.clientNumbersList.item02.description'),
      numbers: 180000,
    },
    {
      title: t('whoWeAre.clientNumbersList.item03.title'),
      info: t('whoWeAre.clientNumbersList.item03.description'),
      numbers: 400,
    },
  ];

  const focusAreas = [
    tHeader('menuItems.services.subMenu.service01'),
    tHeader('menuItems.services.subMenu.service03'),
    tHeader('menuItems.services.subMenu.service05'),
    tHeader('menuItems.services.subMenu.service02'),
  ];

  const values = [
    { number: 1, icon: <FaHandshake /> },
    { number: 2, icon: <FaShieldHalved /> },
    { number: 3, icon: <FaRoute /> },
    { number: 4, icon: <FaPeopleGroup /> },
  ];

  return (
    <section className={styles.sessionWhoWeAre}>
      <div className={styles.cloudNetwork} aria-hidden="true">
        <svg viewBox="0 0 760 260" fill="none">
          <path className={styles.cloudOutline} d="M380 28c-27 0-50 18-57 43-4-1-9-2-14-2-31 0-56 25-56 56s25 56 56 56h168c33 0 59-26 59-58 0-30-23-55-53-58-8-22-29-37-53-37-17 0-33 8-43 21-3-13-4-21-7-21Z" />
          <path className={styles.cloudLink} d="M309 181v26H190m261-26v26h119m-190-26v48" />
          <circle className={styles.cloudNode} cx="190" cy="207" r="5" />
          <circle className={styles.cloudNode} cx="570" cy="207" r="5" />
          <circle className={styles.cloudNode} cx="380" cy="229" r="5" />
          <circle className={styles.cloudPulse} cx="380" cy="116" r="8" />
        </svg>
      </div>

      <ContentTag fluid>
        <motion.div
          className={styles.contentPartOne}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .2 }}
          transition={{ duration: .7, ease: 'easeOut' }}
        >
          <div className={styles.contentDescription}>
            <Tag>{t('whoWeAre.tag')}</Tag>
            <h2>
              {t('whoWeAre.title')} <strong>{t('whoWeAre.titleStrong')}</strong>
            </h2>

            <div className={styles.focusTags}>
              {focusAreas.map((area, index) => (
                <motion.span
                  key={area}
                  initial={{ opacity: 0, scale: .88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: .35, delay: index * .08 }}
                >
                  <Tag>{area}</Tag>
                </motion.span>
              ))}
            </div>

            <p><HighlightedCopy text={t('whoWeAre.description01')} phrases={highlightPhrases[0]} /></p>
            <p><HighlightedCopy text={t('whoWeAre.description02')} phrases={highlightPhrases[1]} /></p>
          </div>

          <motion.ul
            className={styles.listBusinessResult}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: .2 }}
          >
            {clientList.map((client, index) => (
              <motion.li
                className={styles.itemBusiness}
                key={client.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: .55, delay: index * .12, ease: 'easeOut' }}
              >
                <div className={styles.boxText}>
                  <span className={styles.metricTitle}>{client.title}</span>
                  <CountUp to={client.numbers} locale={locale} />
                  <p>{client.info}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className={styles.contentValues}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .15 }}
          transition={{ duration: .7, ease: 'easeOut' }}
        >
          <p className={styles.info}>{t('whoWeAre.contentValues.info')}</p>
          <h3 className={styles.subtitle}>{t('whoWeAre.contentValues.subtitle')}</h3>

          <ul className={styles.listValues}>
              {values.map(({ number, icon }, index) => (
              <motion.li
                className={styles.valueItem}
                  key={number}
                tabIndex={0}
                  aria-label={t(`whoWeAre.listValues.item0${number}.title`)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .2 }}
                transition={{ duration: .5, delay: index * .1 }}
              >
                <span className={styles.valueIndex}>0{number}</span>
                <span className={styles.valueIcon} aria-hidden="true">{icon}</span>
                <span className={styles.valueTitleVertical} aria-hidden="true">
                  {t(`whoWeAre.listValues.item0${number}.title`)}
                </span>
                <span className={styles.valueTitle}>
                  {t(`whoWeAre.listValues.item0${number}.title`)}
                </span>
                <p>{t(`whoWeAre.listValues.item0${number}.description`)}</p>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </ContentTag>
    </section>
  );
}

export default SessionWhoWeAreComponent;
