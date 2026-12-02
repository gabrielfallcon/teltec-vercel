'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import styles from './page-loader.module.scss';

const randomStar = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const backgroundStars = Array.from({ length: 190 }, (_, index) => ({
  x: randomStar(index + 41) * 1440,
  y: randomStar(index + 231) * 900,
  r: .45 + randomStar(index + 421) * (index % 19 === 0 ? 1.7 : .8),
  opacity: .16 + randomStar(index + 611) * .64,
  twinkle: index % 17 === 0,
  delay: randomStar(index + 801) * -9,
}));

const loaderSpiral = Array.from({ length: 210 }, (_, index) => {
  const progress = index / 209;
  const angle = progress * Math.PI * 4.1 - .6;
  const radius = 12 + progress * 540;
  const x = 720 + Math.cos(angle) * radius;
  const y = 450 + Math.sin(angle) * radius * .56;
  return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(' ');

const logoSpiral = Array.from({ length: 100 }, (_, index) => {
  const progress = index / 99;
  const angle = progress * Math.PI * 3.2 - .8;
  const radius = 8 + progress * 95;
  const x = 180 + Math.cos(angle) * radius;
  const y = 110 + Math.sin(angle) * radius * .54;
  return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(' ');

const logoStars = Array.from({ length: 44 }, (_, index) => ({
  x: 14 + randomStar(index + 991) * 332,
  y: 8 + randomStar(index + 1035) * 204,
  r: .45 + randomStar(index + 1079) * 1.1,
  opacity: .2 + randomStar(index + 1123) * .6,
}));

function PageLoaderComponent() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const t = useTranslations('Loader');

  useEffect(() => {
    let frame = 0;
    const startedAt = performance.now();
    const updateProgress = (now: number) => {
      const nextProgress = Math.min(100, ((now - startedAt) / 5000) * 100);
      setProgress(nextProgress);
      if (nextProgress < 100) frame = window.requestAnimationFrame(updateProgress);
      else setVisible(false);
    };

    frame = window.requestAnimationFrame(updateProgress);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.loader} role="status" aria-live="polite" aria-label={t('title')}>
      <svg className={styles.galaxyField} viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="loader-nebula" cx="720" cy="450" r="690" gradientUnits="userSpaceOnUse">
            <stop stopColor="#153b58" stopOpacity=".42" />
            <stop offset=".58" stopColor="#0a1e33" stopOpacity=".22" />
            <stop offset="1" stopColor="#02050d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="loader-galaxy-arm" x1="280" y1="250" x2="1180" y2="670" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4f879f" stopOpacity=".02" />
            <stop offset=".52" stopColor="#9ac8d5" stopOpacity=".44" />
            <stop offset="1" stopColor="#579ab1" stopOpacity=".04" />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#loader-nebula)" />
        <g className={styles.galaxyArms}>
          <path d={loaderSpiral} />
          <path d={loaderSpiral} transform="rotate(180 720 450)" />
        </g>
        <g className={styles.backgroundStars}>
          {backgroundStars.map((star, index) => (
            <circle
              key={index}
              className={star.twinkle ? styles.starTwinkle : undefined}
              cx={star.x.toFixed(1)}
              cy={star.y.toFixed(1)}
              r={star.r.toFixed(2)}
              fill={index % 6 === 0 ? '#a7e3ef' : '#e0e9f1'}
              opacity={star.opacity.toFixed(2)}
              style={star.twinkle ? { animationDelay: `${star.delay}s` } : undefined}
            />
          ))}
        </g>
      </svg>
      <div className={styles.spaceHaze} aria-hidden="true" />

      <div className={styles.loaderContent}>
        <div className={styles.logoStage} aria-hidden="true">
          <svg viewBox="0 0 360 220" fill="none">
            <defs>
              <linearGradient id="loader-logo-arm" x1="70" y1="45" x2="285" y2="178" gradientUnits="userSpaceOnUse">
                <stop stopColor="#427c99" stopOpacity=".08" />
                <stop offset=".52" stopColor="#a7e8f3" stopOpacity=".58" />
                <stop offset="1" stopColor="#3389a8" stopOpacity=".1" />
              </linearGradient>
              <radialGradient id="loader-logo-nebula" cx="180" cy="110" r="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3a9dbc" stopOpacity=".13" />
                <stop offset="1" stopColor="#14374b" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="180" cy="110" rx="155" ry="92" fill="url(#loader-logo-nebula)" />
            <path className={styles.logoGalaxyArm} d={logoSpiral} />
            <path className={styles.logoGalaxyArm} d={logoSpiral} transform="rotate(180 180 110)" />
            <g className={styles.logoStars}>
              {logoStars.map((star, index) => (
                <circle key={index} cx={star.x.toFixed(1)} cy={star.y.toFixed(1)} r={star.r.toFixed(1)} opacity={star.opacity.toFixed(2)} />
              ))}
            </g>
            <g transform="translate(165 99) scale(1.02)">
              <path className={`${styles.logoPiece} ${styles.logoPieceOne}`} pathLength="1" d="M17.939 0H29.999V8.997H26.936C21.971 8.997 17.939 4.966 17.939 0Z" />
              <path className={`${styles.logoPiece} ${styles.logoPieceTwo}`} pathLength="1" d="M17.924 8.997C17.938 8.997 17.949 9.008 17.949 9.022V20.969C17.949 20.982 17.938 20.994 17.924 20.994H8.977C8.964 20.994 8.952 20.983 8.952 20.969C8.952 17.017 12.972 8.997 17.924 8.997Z" />
              <path className={`${styles.logoPiece} ${styles.logoPieceThree}`} pathLength="1" d="M17.949 8.997H8.997C4.032 8.997 0 4.966 0 0H8.952C13.917 0 17.949 4.031 17.949 8.997Z" />
            </g>
          </svg>
        </div>

        <h1>{t('title')}</h1>
        <p>{t('description')}</p>

        <div className={styles.progressRow}>
          <span>{t('status')}</span>
          <strong>{Math.floor(progress)}%</strong>
        </div>
        <div className={styles.progressTrack}>
          <span className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

export default PageLoaderComponent;
