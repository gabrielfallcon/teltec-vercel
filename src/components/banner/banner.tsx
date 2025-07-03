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
import Image from 'next/image';

// Agora cada imagem tem um link associado a ela
const mobileImages = [
  { src: 'assets/svg/mobile-2.svg', link: '/service/cms', isTarget: false },
  { src: 'assets/svg/mobile-3.svg', link: '/service/pms', isTarget: false },
  {
    src: 'assets/svg/mobile-4.svg',
    link: 'https://materiais.teltecsolutions.com.br/porsche-cup_teltec_2025',
    isTarget: true,
  },
];

const desktopImages = [
  { src: 'assets/svg/2.svg', link: '/service/cms', isTarget: false },
  { src: 'assets/svg/3.svg', link: '/service/pms', isTarget: false },
  {
    src: 'assets/svg/Porsche.svg',
    link: 'https://materiais.teltecsolutions.com.br/porsche-cup_teltec_2025',
    isTarget: true,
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
        autoplay={{ delay: 4000 }}
        onSwiper={swiper => (swiperRef.current = swiper)}
        onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
        className={styles.swiper}
      >
        {images.map((image, idx) => (
          <SwiperSlide key={idx}>
            <Link
              href={image.link}
              target={image.isTarget ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              <Image
                src={image.src}
                alt={`Banner ${idx + 1}`}
                className={styles.image}
                width={1300}
                height={700}
              />
            </Link>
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
