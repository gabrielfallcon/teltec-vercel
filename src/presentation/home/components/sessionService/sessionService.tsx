'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import {
  FiCloud,
  FiCode,
  FiDollarSign,
  FiMonitor,
  FiShield,
  FiTrendingUp,
} from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import styles from './sessionService.module.scss';

const servicePanels: {
  id: string;
  services: {
    title: string;
    description: string;
    href: string;
    image: string;
    icon: IconType;
  }[];
}[] = [
  {
    id: 'cloud-data',
    services: [
      {
        title: 'slide01.contentCloud',
        description: 'slide01.contentCloud',
        href: '/service/infraestrutura-cloud',
        image: '/assets/service-images/infracloud.jpeg',
        icon: FiCloud,
      },
      {
        title: 'slide01.contentManager',
        description: 'slide01.contentManager',
        href: '/service/gestao-de-custos-na-nuvem',
        image: '/assets/banners/banner-01.webp',
        icon: FiDollarSign,
      },
      {
        title: 'slide01.contentIa',
        description: 'slide01.contentIa',
        href: '/service/dados-e-ia',
        image: '/assets/service-images/ia.jpeg',
        icon: FiTrendingUp,
      },
    ],
  },
  {
    id: 'modern-security-apps',
    services: [
      {
        title: 'slide02.modernWork',
        description: 'slide02.modernWork',
        href: '/service/ambiente-de-trabalho-moderno',
        image: '/assets/service-images/ambiente-trabalho-remoto.jpeg',
        icon: FiMonitor,
      },
      {
        title: 'slide02.security',
        description: 'slide02.security',
        href: '/service/seguranca-e-governanca',
        image: '/assets/service-images/seguranca-governancia.jpeg',
        icon: FiShield,
      },
      {
        title: 'slide02.applications',
        description: 'slide02.applications',
        href: '/service/inovacao-de-aplicacoes',
        image: '/assets/service-images/inovacao-e-aplicacao.jpeg',
        icon: FiCode,
      },
    ],
  },
];

function SessionServiceComponent() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pageRef = useRef<HTMLSpanElement>(null);
  const t = useTranslations('Home');

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track) return;

    const updateScroll = () => {
      const sectionRect = section.getBoundingClientRect();
      const scrollRange = Math.max(1, section.offsetHeight - stage.clientHeight);
      const progress = Math.max(0, Math.min(1, -sectionRect.top / scrollRange));
      const horizontalRange = Math.max(0, track.scrollWidth - stage.clientWidth);
      track.style.transform = `translate3d(${-horizontalRange * progress}px, 0, 0)`;
      if (progressRef.current) progressRef.current.style.width = `${progress * 100}%`;
      if (pageRef.current) pageRef.current.textContent = progress < .5 ? '01' : '02';
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    const resizeObserver = new ResizeObserver(updateScroll);
    resizeObserver.observe(stage);
    resizeObserver.observe(track);

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.sessionService} aria-label={t('service.title')}>
      <div ref={stageRef} className={styles.horizontalStage}>
        <svg className={styles.sectionBridge} viewBox="0 0 720 88" preserveAspectRatio="none" aria-hidden="true">
          <path d="M360 0v34c0 22-100 15-100 54M360 34c0 22 100 15 100 54M360 34v54" />
          <circle cx="260" cy="88" r="3" />
          <circle cx="360" cy="88" r="3" />
          <circle cx="460" cy="88" r="3" />
        </svg>

        <header className={styles.sectionHeader}>
          <span className={styles.eyebrow}>TELTEC DATA / 02</span>
          <h2>{t('service.title')}</h2>
          <p>{t('service.gridIntro')}</p>
        </header>

        <div ref={trackRef} className={styles.horizontalTrack}>
          {servicePanels.map((panel, panelIndex) => (
            <div className={styles.panel} key={panel.id} aria-label={`Grupo ${panelIndex + 1}`}>
              <div className={styles.serviceGrid}>
                {panel.services.map((service, serviceIndex) => {
                  const Icon = service.icon;
                  return (
                    <Link
                      className={styles.serviceCard}
                      href={service.href}
                      key={service.href}
                      style={{ '--service-image': `url("${service.image}")` } as CSSProperties}
                    >
                      <span className={styles.preview} aria-hidden="true" />
                      <span className={styles.cardShade} aria-hidden="true" />
                      <span className={styles.cardContent}>
                        <span className={styles.cardIcon}><Icon aria-hidden="true" /></span>
                        <span className={styles.cardText}>
                          <span className={styles.cardIndex}>0{panelIndex * 3 + serviceIndex + 1}</span>
                          <strong>{t(`service.${service.title}.title`)}</strong>
                          <span className={styles.description}>{t(`service.${service.description}.info`)}</span>
                        </span>
                        <span className={styles.cardArrow} aria-hidden="true">↗</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.scrollControl} aria-hidden="true">
          <span className={styles.scrollLabel}>{t('service.scrollHint')}</span>
          <span className={styles.progressTrack}><span ref={progressRef} className={styles.progressFill} /></span>
          <span className={styles.pageCount}><span ref={pageRef}>01</span> / 02</span>
          <span className={styles.scrollArrow}>→</span>
        </div>
      </div>
    </section>
  );
}

export default SessionServiceComponent;
