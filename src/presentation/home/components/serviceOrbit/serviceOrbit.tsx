'use client';

import { useEffect, useRef } from 'react';
import { FiCloud, FiCode, FiDollarSign, FiMonitor, FiShield, FiTrendingUp } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import styles from './serviceOrbit.module.scss';

const services: { title: string; description: string; href: string; icon: IconType }[] = [
  { title: 'slide01.contentCloud', description: 'slide01.contentCloud', href: '/service/infraestrutura-cloud', icon: FiCloud },
  { title: 'slide01.contentManager', description: 'slide01.contentManager', href: '/service/gestao-de-custos-na-nuvem', icon: FiDollarSign },
  { title: 'slide01.contentIa', description: 'slide01.contentIa', href: '/service/dados-e-ia', icon: FiTrendingUp },
  { title: 'slide02.modernWork', description: 'slide02.modernWork', href: '/service/ambiente-de-trabalho-moderno', icon: FiMonitor },
  { title: 'slide02.security', description: 'slide02.security', href: '/service/seguranca-e-governanca', icon: FiShield },
  { title: 'slide02.applications', description: 'slide02.applications', href: '/service/inovacao-de-aplicacoes', icon: FiCode },
];

const insights = [
  'Tecnologia que conecta',
  'Integração sem barreiras',
  'Conexões mais inteligentes',
  'Dados prontos para evoluir',
  'Inovação em cada conexão',
  'Infraestrutura para crescer',
  'Segurança em toda a jornada',
  'Nuvem com mais flexibilidade',
  'Seu próximo passo começa aqui',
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
  const connectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const scrollTrack = stage?.parentElement;
    const connections = connectionsRef.current;
    if (!stage || !scrollTrack || !connections) return;

    let revealFrame = 0;
    let motionFrame = 0;
    let lastMotionTime = 0;
    let settled = false;
    let pointer: Point | null = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const serviceCards = Array.from(stage.querySelectorAll<HTMLElement>('[data-service]'));
    const cards = [...serviceCards, ...stage.querySelectorAll<HTMLElement>('[data-insight]')];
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
      const rect = active && pointer ? stage.getBoundingClientRect() : null;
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

        const offsetScale = Math.max(0.62, Math.min(1, stage.clientWidth / 1000));
        cards.forEach((card, index) => {
          const horizontalOffset = (index % 2 === 0 ? -1 : 1) * (24 + Math.floor(index / 2) * 9) * offsetScale;
          const verticalOffset = (index - 2.5) * 34 * offsetScale;
          const startX = stage.clientWidth / 2 - card.offsetWidth / 2 + horizontalOffset;
          const startY = stage.clientHeight / 2 - card.offsetHeight / 2 + verticalOffset;
          const x = (startX - card.offsetLeft) * (1 - travel);
          const y = (startY - card.offsetTop) * (1 - travel);
          card.style.setProperty('--card-progress', travel.toFixed(3));
          card.style.setProperty('--card-opacity', travel.toFixed(3));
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
    serviceCards.forEach(card => resizeObserver.observe(card));
    updateConnections();
    updateReveal();
    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerleave', clearPointer);
    stage.addEventListener('pointercancel', clearPointer);
    reducedMotion.addEventListener('change', updateReveal);
    window.addEventListener('scroll', updateReveal, { passive: true });
    window.addEventListener('resize', updateReveal, { passive: true });
    window.addEventListener('blur', clearPointer);
    return () => {
      cancelAnimationFrame(revealFrame);
      cancelAnimationFrame(motionFrame);
      resizeObserver.disconnect();
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', clearPointer);
      stage.removeEventListener('pointercancel', clearPointer);
      reducedMotion.removeEventListener('change', updateReveal);
      window.removeEventListener('scroll', updateReveal);
      window.removeEventListener('resize', updateReveal);
      window.removeEventListener('blur', clearPointer);
    };
  }, []);

  return (
    <section ref={stageRef} className={styles.stage} aria-label={t('service.title')}>
      <div className={styles.heroVisual} aria-hidden="true">
        <div className={styles.ambientField} />
        <svg className={styles.worldMap} viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid meet" fill="none">
          <defs>
            <pattern id="map-dots" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill="#9ddbea" fillOpacity=".58" />
            </pattern>
            <linearGradient id="map-land-edge" x1="150" y1="150" x2="1440" y2="690" gradientUnits="userSpaceOnUse">
              <stop stopColor="#88d2e4" stopOpacity=".12" />
              <stop offset=".5" stopColor="#8cd8e9" stopOpacity=".34" />
              <stop offset="1" stopColor="#72c6db" stopOpacity=".12" />
            </linearGradient>
            <radialGradient id="map-atmosphere" cx="800" cy="420" r="680" gradientUnits="userSpaceOnUse">
              <stop stopColor="#28536b" stopOpacity=".12" />
              <stop offset="1" stopColor="#020711" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="800" fill="url(#map-atmosphere)" />
          <g className={styles.mapGrid}>
            <path d="M110 400H1490M170 330H1430M170 470H1430" />
            <path d="M800 110V700M610 145V680M990 145V680" />
          </g>
          <g className={styles.mapContinents}>
            <path d="M140 205 181 169 232 152 277 158 314 143 355 158 382 181 422 188 449 217 435 246 451 270 426 296 403 301 389 333 356 346 343 380 315 394 292 425 267 414 258 383 231 371 219 344 188 329 178 300 153 278 142 247 122 226Z" />
            <path d="M385 411 414 420 438 444 449 473 466 497 462 525 478 553 467 584 456 616 442 652 422 682 410 653 406 621 389 594 393 564 376 540 381 511 364 484 371 454Z" />
            <path d="M438 123 474 105 509 111 535 132 526 158 494 170 460 159Z" />
            <path d="M690 211 713 188 744 185 766 198 786 193 804 207 798 224 770 231 754 248 727 245 712 232 690 231Z" />
            <path d="M730 255 759 245 785 260 802 291 819 314 812 351 799 377 791 411 770 446 757 480 739 509 728 481 723 450 706 422 703 388 689 359 695 328 681 302 693 279Z" />
            <path d="M791 204 833 184 884 183 922 166 968 174 1009 159 1053 169 1097 156 1145 176 1191 169 1231 189 1270 185 1310 208 1351 217 1380 246 1415 259 1424 285 1399 302 1362 294 1337 309 1300 302 1275 322 1243 311 1219 330 1189 316 1156 328 1127 310 1090 319 1065 296 1030 302 1004 279 971 288 948 266 914 278 890 256 856 263 834 242 805 238Z" />
            <path d="M1214 348 1241 340 1266 354 1274 377 1256 394 1229 387Z" />
            <path d="M1308 455 1344 439 1383 448 1412 470 1404 493 1372 506 1341 493 1319 477Z" />
            <path d="M1433 553 1458 546 1479 561 1474 581 1448 587 1431 573Z" />
          </g>
          <g className={styles.mapLandDots}>
            <path d="M140 205 181 169 232 152 277 158 314 143 355 158 382 181 422 188 449 217 435 246 451 270 426 296 403 301 389 333 356 346 343 380 315 394 292 425 267 414 258 383 231 371 219 344 188 329 178 300 153 278 142 247 122 226Z" />
            <path d="M385 411 414 420 438 444 449 473 466 497 462 525 478 553 467 584 456 616 442 652 422 682 410 653 406 621 389 594 393 564 376 540 381 511 364 484 371 454Z" />
            <path d="M438 123 474 105 509 111 535 132 526 158 494 170 460 159Z" />
            <path d="M690 211 713 188 744 185 766 198 786 193 804 207 798 224 770 231 754 248 727 245 712 232 690 231Z" />
            <path d="M730 255 759 245 785 260 802 291 819 314 812 351 799 377 791 411 770 446 757 480 739 509 728 481 723 450 706 422 703 388 689 359 695 328 681 302 693 279Z" />
            <path d="M791 204 833 184 884 183 922 166 968 174 1009 159 1053 169 1097 156 1145 176 1191 169 1231 189 1270 185 1310 208 1351 217 1380 246 1415 259 1424 285 1399 302 1362 294 1337 309 1300 302 1275 322 1243 311 1219 330 1189 316 1156 328 1127 310 1090 319 1065 296 1030 302 1004 279 971 288 948 266 914 278 890 256 856 263 834 242 805 238Z" />
            <path d="M1214 348 1241 340 1266 354 1274 377 1256 394 1229 387Z" />
            <path d="M1308 455 1344 439 1383 448 1412 470 1404 493 1372 506 1341 493 1319 477Z" />
            <path d="M1433 553 1458 546 1479 561 1474 581 1448 587 1431 573Z" />
          </g>
        </svg>
        <div className={styles.dottedGrid} />
      </div>

      <header className={styles.intro}>
        <h1>
          <span>{t('service.heroLine')}</span>
          <span className={styles.highlight}>{t('service.heroHighlight')}</span>
        </h1>
      </header>

      <div ref={connectionsRef} className={styles.serviceConnections} aria-hidden="true">
        {serviceConnections.map(([from, , to], index) => (
          <span
            className={styles.connectionLine}
            data-connection={`${from + 1}-${to + 1}`}
            key={`${from}-${to}`}
          >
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

      <div className={styles.insights} aria-label="Conectividade e inovação">
        {insights.map((phrase, index) => (
          <div className={styles.insightCard} data-insight={index + 1} key={phrase}>
            <span className={styles.insightSignal} aria-hidden="true" />
            <span>{phrase}</span>
          </div>
        ))}
      </div>

      <div className={styles.sectionConnector} aria-hidden="true"><span /></div>
    </section>
  );
}
