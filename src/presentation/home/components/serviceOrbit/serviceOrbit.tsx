'use client';

import { useEffect, useRef } from 'react';
import { FiCloud, FiCode, FiDollarSign, FiMonitor, FiShield, FiTrendingUp } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import NetworkGlobe from './network-globe';
import styles from './serviceOrbit.module.scss';

const services: { title: string; description: string; href: string; icon: IconType }[] = [
  { title: 'slide01.contentCloud', description: 'slide01.contentCloud', href: '/service/infraestrutura-cloud', icon: FiCloud },
  { title: 'slide01.contentManager', description: 'slide01.contentManager', href: '/service/gestao-de-custos-na-nuvem', icon: FiDollarSign },
  { title: 'slide01.contentIa', description: 'slide01.contentIa', href: '/service/dados-e-ia', icon: FiTrendingUp },
  { title: 'slide02.modernWork', description: 'slide02.modernWork', href: '/service/ambiente-de-trabalho-moderno', icon: FiMonitor },
  { title: 'slide02.security', description: 'slide02.security', href: '/service/seguranca-e-governanca', icon: FiShield },
  { title: 'slide02.applications', description: 'slide02.applications', href: '/service/inovacao-de-aplicacoes', icon: FiCode },
];

const serviceConnections = [
  [0, 'right', 1, 'left'],
  [1, 'bottom', 3, 'top'],
  [3, 'bottom', 5, 'top'],
  [5, 'left', 4, 'right'],
  [4, 'top', 2, 'bottom'],
  [2, 'top', 0, 'bottom'],
] as const;

const connectionPorts = {
  top: [.5, 0],
  right: [1, .5],
  bottom: [.5, 1],
  left: [0, .5],
} as const;

const signalTimePerConnection = 1.2;

type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export default function ServiceOrbit() {
  const t = useTranslations('Home');
  const stageRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const connectionsRef = useRef<HTMLDivElement>(null);
  const globeProgress = useRef(0);

  useEffect(() => {
    const stage = stageRef.current;
    const scrollTrack = stage?.parentElement;
    const panel = panelRef.current;
    const connections = connectionsRef.current;
    if (!stage || !scrollTrack || !panel || !connections) return;

    let revealFrame = 0;
    let motionFrame = 0;
    let lastMotionTime = 0;
    let settled = false;
    let pointer: Point | null = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const serviceCards = Array.from(panel.querySelectorAll<HTMLElement>('[data-service]'));
    const lines = connections.querySelectorAll<HTMLElement>('[data-connection]');
    const offsets = serviceCards.map(() => ({ x: 0, y: 0 }));
    let bounds = measureCards();

    function measureCards() {
      return serviceCards.map(card => ({
        left: card.offsetLeft,
        top: card.offsetTop,
        width: card.offsetWidth,
        height: card.offsetHeight,
      }));
    }

    function updateConnections() {
      serviceConnections.forEach(([from, fromSide, to, toSide], index) => {
        const start = bounds[from];
        const end = bounds[to];
        const [startX, startY] = connectionPorts[fromSide];
        const [endX, endY] = connectionPorts[toSide];
        const x = start.left + start.width * startX + offsets[from].x;
        const y = start.top + start.height * startY + offsets[from].y;
        const dx = end.left + end.width * endX + offsets[to].x - x;
        const dy = end.top + end.height * endY + offsets[to].y - y;
        const line = lines[index];
        line.style.width = `${Math.hypot(dx, dy)}px`;
        line.style.transform = `translate(${x}px, ${y}px) rotate(${Math.atan2(dy, dx)}rad)`;
      });
    }

    function scheduleMotion() {
      if (!motionFrame) motionFrame = requestAnimationFrame(updateMotion);
    }

    const updateMotion = (now: number) => {
      motionFrame = 0;
      const damping = 1 - Math.exp(-Math.min(now - lastMotionTime, 34) / 75);
      lastMotionTime = now;
      const active = settled && !reducedMotion.matches;
      const rect = active && pointer ? panel.getBoundingClientRect() : null;
      let localPointer: Point | null = null;
      if (pointer && rect && pointer.x >= rect.left && pointer.x < rect.right && pointer.y >= rect.top && pointer.y < rect.bottom) {
        localPointer = { x: pointer.x - rect.left, y: pointer.y - rect.top };
      }

      let moving = false;
      let changed = false;
      offsets.forEach((offset, index) => {
        let targetX = 0;
        let targetY = 0;
        if (localPointer && rect) {
          const { left, top, width, height } = bounds[index];
          const dx = left + width / 2 - localPointer.x;
          const dy = top + height / 2 - localPointer.y;
          const distance = Math.hypot(dx, dy);
          const radius = Math.max(width, height) / 2 + 120;
          const force = 24 * clamp(1 - distance / radius, 0, 1) / Math.max(30, distance);
          targetX = clamp(dx * force, Math.min(0, 4 - left), Math.max(0, rect.width - left - width - 4));
          targetY = clamp(dy * force, Math.min(0, 4 - top), Math.max(0, rect.height - top - height - 4));
        }

        const stillMoving = active && Math.hypot(targetX - offset.x, targetY - offset.y) > .08;
        const x = stillMoving ? offset.x + (targetX - offset.x) * damping : targetX;
        const y = stillMoving ? offset.y + (targetY - offset.y) * damping : targetY;
        moving ||= stillMoving;
        if (x === offset.x && y === offset.y) return;
        changed = true;
        offset.x = x;
        offset.y = y;
        serviceCards[index].style.setProperty('--repel-x', `${x}px`);
        serviceCards[index].style.setProperty('--repel-y', `${y}px`);
      });

      if (changed) updateConnections();
      if (moving) scheduleMotion();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || reducedMotion.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      if (settled) scheduleMotion();
    };
    const clearPointer = () => {
      pointer = null;
      if (settled) scheduleMotion();
    };

    const updateReveal = () => {
      if (revealFrame) return;
      revealFrame = requestAnimationFrame(() => {
        revealFrame = 0;
        const rect = scrollTrack.getBoundingClientRect();
        const range = Math.max(1, scrollTrack.offsetHeight - stage.offsetHeight);
        const documentTop = Math.max(0, rect.top + window.scrollY);
        const progress = clamp((window.scrollY - documentTop) / range, 0, 1);
        const travel = reducedMotion.matches ? 1 : clamp(progress / 0.5, 0, 1);
        const easedTravel = travel * travel * (3 - 2 * travel);
        globeProgress.current = progress;
        panel.style.setProperty('--service-reveal', easedTravel.toFixed(3));
        panel.style.setProperty('--globe-zoom', progress.toFixed(4));
        panel.toggleAttribute('data-services-visible', travel > 0.025);

        serviceCards.forEach((card, index) => {
          const { left, top, width, height } = bounds[index];
          const startX = (panel.clientWidth - width) / 2;
          const startY = (panel.clientHeight - height) / 2;
          const x = (startX - left) * (1 - easedTravel);
          const y = (startY - top) * (1 - easedTravel);
          card.style.setProperty('--card-progress', travel.toFixed(3));
          card.style.setProperty('--card-opacity', easedTravel.toFixed(3));
          card.style.setProperty('--card-x', `${x.toFixed(1)}px`);
          card.style.setProperty('--card-y', `${y.toFixed(1)}px`);
          card.style.setProperty('--card-blur', `${(1 - travel) * 3.5}px`);
          card.style.setProperty('--card-scale', (0.94 + travel * 0.06).toFixed(3));
        });
        settled = travel === 1;
        stage.toggleAttribute('data-services-settled', settled);
        connections.toggleAttribute('data-visible', settled);
        scheduleMotion();
      });
    };

    const resizeObserver = new ResizeObserver(() => {
      bounds = measureCards();
      updateConnections();
      updateReveal();
    });
    resizeObserver.observe(stage);
    resizeObserver.observe(panel);
    serviceCards.forEach(card => resizeObserver.observe(card));
    updateConnections();
    updateReveal();
    panel.addEventListener('pointermove', handlePointerMove, { passive: true });
    panel.addEventListener('pointerleave', clearPointer);
    panel.addEventListener('pointercancel', clearPointer);
    reducedMotion.addEventListener('change', updateReveal);
    window.addEventListener('scroll', updateReveal, { passive: true });
    window.addEventListener('resize', updateReveal, { passive: true });
    window.addEventListener('blur', clearPointer);
    return () => {
      cancelAnimationFrame(revealFrame);
      cancelAnimationFrame(motionFrame);
      resizeObserver.disconnect();
      panel.removeEventListener('pointermove', handlePointerMove);
      panel.removeEventListener('pointerleave', clearPointer);
      panel.removeEventListener('pointercancel', clearPointer);
      reducedMotion.removeEventListener('change', updateReveal);
      window.removeEventListener('scroll', updateReveal);
      window.removeEventListener('resize', updateReveal);
      window.removeEventListener('blur', clearPointer);
    };
  }, []);

  return (
    <section ref={stageRef} className={styles.stage} aria-label={t('service.title')}>
      <header className={styles.intro}>
        <h1>{t('service.heroLine')}</h1>
        <p className={styles.highlight}>{t('service.heroHighlight')}</p>
        <p className={styles.heroDescription}>{t('service.heroDescription')}</p>
      </header>

      <div ref={panelRef} className={styles.visualPanel}>
        <NetworkGlobe progress={globeProgress} />
        <div ref={connectionsRef} className={styles.serviceConnections} aria-hidden="true">
          {serviceConnections.map(([from, , to], index) => (
            <span className={styles.connectionLine} data-connection key={`${from}-${to}`}>
              <span
                className={styles.connectionPulse}
                style={{
                  animationDelay: `${index * signalTimePerConnection}s`,
                  animationDuration: `${serviceConnections.length * signalTimePerConnection}s`,
                }}
              />
            </span>
          ))}
        </div>

        <nav className={styles.services} aria-label={t('service.title')}>
          {services.map(({ title, description, href, icon: Icon }, index) => (
            <Link
              className={styles.serviceCard}
              data-service={index + 1}
              href={href}
              key={href}
            >
              <span className={styles.cardMeta}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>{t(`service.${title}.title`)}</span>
                <span className={styles.cardIndex}>0{index + 1}</span>
              </span>
              <span className={styles.cardBody}>
                <span className={styles.icon}><Icon aria-hidden="true" /></span>
                <span className={styles.cardDescription}>{t(`service.${description}.info`)}</span>
                <span className={styles.cardArrow} aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </nav>

      </div>

      <div className={styles.sectionConnector} aria-hidden="true"><span /></div>
    </section>
  );
}
