'use client';

import Image from 'next/image';
import {
  BannerStaticTag,
  ButtonTag,
  ContentTag,
  NewsletterTag,
  Tag,
} from '@/components';
import styles from './partner.module.scss';
import clsx from 'clsx';
import { FiArrowRight } from 'react-icons/fi';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { Partner } from './components/partner-slider/partner-slider';
import { PartnerSliderTag } from './components';
import { useTranslations } from 'next-intl';

const partners: Partner[] = [
  {
    id: '1',
    link: '/partner/microsoft',
    logo: '/assets/png/microsoft-logo.png',
    name: 'Microsoft',
  },
  {
    id: '2',
    link: '/partner/microsoft',
    logo: '/assets/png/microsoft-logo.png',
    name: 'Microsoft',
  },
  {
    id: '3',
    link: '/partner/microsoft',
    logo: '/assets/png/microsoft-logo.png',
    name: 'Microsoft',
  },
  {
    id: '4',
    link: '/partner/microsoft',
    logo: '/assets/png/microsoft-logo.png',
    name: 'Microsoft',
  },
  {
    id: '5',
    link: '/partner/microsoft',
    logo: '/assets/png/microsoft-logo.png',
    name: 'Microsoft',
  },
  {
    id: '6',
    link: '/partner/microsoft',
    logo: '/assets/png/microsoft-logo.png',
    name: 'Microsoft',
  },
];

function PartnerComponent() {
  const { isMobile } = useBreakpoint();
  const t = useTranslations('Partner');

  return (
    <>
      <div className={styles.partnerWrapper}>
        <BannerStaticTag
          backgroundColor="#13294B"
          title={t('banner.title')}
          description={t('banner.description')}
          logo="/assets/png/microsoft-logo.png"
        />
        <section className={styles.partnerList}>
          <h2>
            {t('partnerList.title01')}{' '}
            <strong>{t('partnerList.titleStrong')}</strong>{' '}
            {t('partnerList.title02')}
          </h2>

          <PartnerSliderTag partners={partners} />
        </section>
        <section>
          <ContentTag>
            <div className={clsx(styles.content, styles.serviceContent)}>
              <Image
                alt="Nossos Serviços"
                src="/assets/svg/NossosServicos.svg"
                width={458}
                height={550}
                className={styles.imgService}
              />

              <div className={styles.serviceDescription}>
                <Tag>{t('serviceContent.serviceTag')}</Tag>

                <h2>
                  {t('serviceContent.title')}{' '}
                  <strong>{t('serviceContent.titleStrong')}</strong>
                </h2>

                <p>{t('serviceContent.description01')}</p>

                <p>{t('serviceContent.description02')}</p>

                <ButtonTag
                  label={t('button')}
                  size={isMobile ? 'lg' : 'md'}
                  variant="primary"
                  icon={<FiArrowRight size={20} color="#fafafa" />}
                  path="/service"
                />
              </div>
            </div>
          </ContentTag>
        </section>
      </div>
      <NewsletterTag />
    </>
  );
}

export default PartnerComponent;
