'use client';

import { useRef, useState, useEffect } from 'react';
import type { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from './banner.module.scss';
import Link from 'next/link';
import { BannerPMSTag, BannerCMSTag, BannerPorscheTag } from './components';

// Agora cada imagem tem um link associado a ela
const mobileImages = [
  {
    src: 'assets/svg/CMS-background-mobile.svg',
    link: '/service/cms',
    isTarget: false,
    contentBanner: <BannerCMSTag />,
  },
  {
    src: 'assets/svg/PMS-background-mobile.svg',
    link: '/service/pms',
    isTarget: false,
    contentBanner: <BannerPMSTag />,
  },
  {
    src: 'assets/svg/PORSHE-background-mobile.svg',
    link: 'https://materiais.teltecsolutions.com.br/porsche-cup_teltec_2025',
    isTarget: true,
    contentBanner: <BannerPorscheTag />,
  },
];

const desktopImages = [
  {
    src: 'assets/svg/CMS-background-desktop.svg',
    link: '/service/cms',
    isTarget: false,
    contentBanner: <BannerCMSTag />,
  },
  {
    src: 'assets/svg/PMS-background-desktop.svg',
    link: '/service/pms',
    isTarget: false,
    contentBanner: <BannerPMSTag />,
  },
  {
    src: 'assets/svg/PORSHE-background-desktop.svg',
    link: 'https://materiais.teltecsolutions.com.br/porsche-cup_teltec_2025',
    isTarget: true,
    contentBanner: <BannerPorscheTag />,
  },
];

function BannerComponent() {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Função para detectar se é mobile ou não
  const checkMobile = () => {
    if (window.innerWidth <= 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  useEffect(() => {
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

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

export default BannerComponent;
