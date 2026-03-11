'use client';

import { useRef, useState, useEffect } from 'react';
import type { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Link } from '@/i18n/navigation';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from './banner.module.scss';
// import { BannerFromAPI } from '@/interfaces/home';
// import clsx from 'clsx';
// import { ContentTag } from '../content';
import { BannerCMSTag, BannerPMSTag } from './components';
import { BannerIATag } from './components/banner-ia';
import clsx from 'clsx';
export interface BannerData {
  imageDesktop: string;
  imageMobile: string;
  title: string;
  buttonName: string;
  buttonPath: string;
  colorText: string;
  position: 'left' | 'center' | 'right';
}

// interface BannerComponentProps {
//   banners: BannerFromAPI[];
// }

const mobileImages = [
  {
    src: 'assets/banners/banner-01-mobile.webp',
    link: '/service/gestao-de-custos-na-nuvem',
    isTarget: false,
    contentBanner: <BannerCMSTag />,
  },
  {
    src: 'assets/banners/banner-02-mobile.webp',
    link: '/service/infraestrutura-cloud',
    isTarget: false,
    contentBanner: <BannerPMSTag />,
  },
  {
    src: 'assets/banners/banner-03-mobile.webp',

    link: '/service/dados-e-ia',
    isTarget: false,
    contentBanner: <BannerIATag />,
  },
];

const desktopImages = [
  {
    src: 'assets/banners/banner-01.webp',
    link: '/service/gestao-de-custos-na-nuvem',
    isTarget: false,
    contentBanner: <BannerCMSTag />,
  },
  {
    src: 'assets/banners/banner-02.webp',
    link: '/service/infraestrutura-cloud',
    isTarget: false,
    contentBanner: <BannerPMSTag />,
  },
  {
    src: 'assets/banners/banner-03.webp',
    link: '/service/dados-e-ia',
    isTarget: true,
    contentBanner: <BannerIATag />,
  },
];

function BannerComponent() {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const images = isMobile ? mobileImages : desktopImages;

  const [progressBars, setProgressBars] = useState<number[]>(() =>
    images.map(() => 0)
  );
  const autoplayDelay = 4000; // ms - mantenha o mesmo do Swiper autoplay
  // controle de intervalos por índice para limpar depois
  const progressIntervals = useRef<Record<number, number | null>>({});

  // último índice conhecido para detectar loop reset
  const lastIndexRef = useRef<number>(0);

  // função que inicia a animação de um índice
  const startProgressFor = (index: number) => {
    // limpa intervalo antigo se existir
    if (progressIntervals.current[index]) {
      window.clearInterval(progressIntervals.current[index]!);
      progressIntervals.current[index] = null;
    }

    // garante que o progress do index comece em 0 antes de encher
    setProgressBars(prev => {
      const next = [...prev];
      next[index] = 0;
      return next;
    });

    const stepMs = 50; // atualização suave (ms)
    const increment = (stepMs / autoplayDelay) * 100;

    progressIntervals.current[index] = window.setInterval(() => {
      setProgressBars(prev => {
        const next = [...prev];
        next[index] = Math.min(100, prev[index] + increment);
        return next;
      });
    }, stepMs);
  };

  // função para marcar todos anteriores como completos (100%)
  const markPreviousAsComplete = (active: number) => {
    setProgressBars(prev => {
      const next = prev.map((v, i) => {
        if (i < active) return 100;
        if (i === active) return 0; // ativo começa de 0
        return 0; // futuros = 0
      });
      return next;
    });
  };

  // função para limpar todos intervalos
  const clearAllIntervals = () => {
    Object.values(progressIntervals.current).forEach(val => {
      if (val) window.clearInterval(val);
    });
    progressIntervals.current = {};
  };

  // Detecta se é mobile
  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  useEffect(() => {
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // efeito que reage à mudança de activeIndex (swiper.realIndex)
  useEffect(() => {
    const newIndex = activeIndex;
    const lastIndex = lastIndexRef.current;
    const total = images.length;

    // detectar loop reset (ex: last -> 0)
    const isLoopReset = lastIndex === total - 1 && newIndex === 0;

    if (isLoopReset) {
      // zera todas as barras e reinicia o progresso do index 0
      clearAllIntervals();
      setProgressBars(() => images.map(() => 0));
      startProgressFor(0);
    } else {
      // caso normal: marcar anteriores como completas, futuros como 0, iniciar animação do ativo
      clearAllIntervals();
      markPreviousAsComplete(newIndex);
      startProgressFor(newIndex);
    }

    lastIndexRef.current = newIndex;

    // cleanup quando o componente desmonta
    return () => {
      clearAllIntervals();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, images.length]); // re-executa se activeIndex mudar ou se número de slides mudar

  // const varPositionCenter: React.CSSProperties = {
  //   textAlign: 'center',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // };
  // const varPositionLeft: React.CSSProperties = {
  //   textAlign: 'left',
  //   alignItems: 'center',
  //   justifyContent: 'flex-start',
  // };
  // const varPositionRight: React.CSSProperties = {
  //   textAlign: 'right',
  //   alignItems: 'center',
  //   justifyContent: 'flex-end',
  // };
  return (
    <div className={styles.bannerWrapper}>
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        loop
        autoplay={{ delay: 4000 }}
        onSwiper={swiper => (swiperRef.current = swiper)}
        onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
        className={styles.swiper}
      >
        {images.map((image, idx) => (
          <SwiperSlide key={idx}>
            <div
              className={styles.backgroundBanner}
              style={{ backgroundImage: `url(${image.src})` }}
            >
              <Link
                href={image.link}
                target={image.isTarget ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                <div className={styles.contentBanner}>
                  {image.contentBanner}
                </div>
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.contentArrow}>
        <button
          className={clsx(styles.arrow, styles.arrowPrev)}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <FiChevronLeft color="#fafafa" size={32} />
        </button>
        <button
          className={clsx(styles.arrow, styles.arrowNext)}
          onClick={() => swiperRef.current?.slideNext()}
        >
          <FiChevronRight color="#fafafa" size={32} />
        </button>
      </div>

      {/* Progress bars (uma por slide) */}
      <div className={styles.progressBarsWrapper}>
        {images.map((_, idx) => (
          <div key={idx} className={styles.contentProgress}>
            <div className={styles.progressBarItem}>
              <div
                className={styles.progressBarFill}
                style={{ width: `${progressBars[idx] ?? 0}%` }}
              />
            </div>
            <span className={styles.paginationNumber}>0{idx + 1}.</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BannerComponent;
