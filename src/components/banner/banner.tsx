'use client';

import { useRef, useState, useEffect } from 'react';
import type { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from './banner.module.scss';
// import { BannerFromAPI } from '@/interfaces/home';
// import clsx from 'clsx';
// import { ContentTag } from '../content';
import { BannerCMSTag, BannerPMSTag } from './components';
import { BannerIATag } from './components/banner-ia';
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
    src: 'assets/svg/CMS-background-mobile.svg',
    link: '/service/gestao-de-custos-na-nuvem',
    isTarget: false,
    contentBanner: <BannerCMSTag />,
  },
  {
    src: 'assets/svg/PMS-background-mobile.svg',
    link: '/service/infraestrutura-cloud',
    isTarget: false,
    contentBanner: <BannerPMSTag />,
  },
  {
    src: 'assets/svg/CMS-background-mobile.svg',

    link: '/service/dados-e-ia',
    isTarget: true,
    contentBanner: <BannerIATag />,
  },
];

const desktopImages = [
  {
    src: 'assets/svg/CMS-background-desktop.svg',
    link: '/service/gestao-de-custos-na-nuvem',
    isTarget: false,
    contentBanner: <BannerCMSTag />,
  },
  {
    src: 'assets/svg/PMS-background-desktop.svg',
    link: '/service/infraestrutura-cloud',
    isTarget: false,
    contentBanner: <BannerPMSTag />,
  },
  {
    src: 'assets/svg/CMS-background-desktop.svg',
    link: '/service/dados-e-ia',
    isTarget: true,
    contentBanner: <BannerIATag />,
  },
];

function BannerComponent() {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detecta se é mobile
  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  useEffect(() => {
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

  const images = isMobile ? mobileImages : desktopImages;

  return (
    <div className={styles.bannerWrapper}>
      <Swiper
        modules={[Navigation, Autoplay]}
        loop
        // autoplay={{ delay: 4000 }}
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
                {image.contentBanner}
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.controls}>
        <div className={styles.controlsContent}>
          <div className={styles.navButtons}>
            <button onClick={() => swiperRef.current?.slidePrev()}>
              <FiArrowLeft color="#121212" size={20} />
            </button>
            <button onClick={() => swiperRef.current?.slideNext()}>
              <FiArrowRight color="#121212" size={20} />
            </button>
          </div>
          <div className={styles.pagination}>
            <span>
              {String(activeIndex + 1).padStart(2, '0')} de{' '}
              {String(images.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BannerComponent
