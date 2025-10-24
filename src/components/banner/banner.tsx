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
import { BannerFromAPI } from '@/interfaces/home';
import clsx from 'clsx';
import { ContentTag } from '../content';

export interface BannerData {
  imageDesktop: string;
  imageMobile: string;
  title: string;
  buttonName: string;
  buttonPath: string;
  colorText: string;
  position: 'left' | 'center' | 'right';
}

interface BannerComponentProps {
  banners: BannerFromAPI[];
}

export default function BannerComponent({ banners }: BannerComponentProps) {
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

  const varPositionCenter: React.CSSProperties = {
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  };
  const varPositionLeft: React.CSSProperties = {
    textAlign: 'left',
    alignItems: 'center',
    justifyContent: 'flex-start',
  };
  const varPositionRight: React.CSSProperties = {
    textAlign: 'right',
    alignItems: 'center',
    justifyContent: 'flex-end',
  };

  return (
    <div className={styles.bannerWrapper}>
      <Swiper
        modules={[Navigation, Autoplay]}
        loop
        autoplay={{ delay: 5000 }}
        onSwiper={swiper => (swiperRef.current = swiper)}
        onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
        className={styles.swiper}
      >
        {banners.map((banner, idx) => {
          const backgroundImage = isMobile
            ? banner.imageMobile.url
            : banner.imageDesktop.url;

          console.log(banner.position, 'inspoec');

          const fontSize = banner.fontSize || 48;

          const positionCurrent =
            banner.position === 'center'
              ? varPositionCenter
              : banner.position === 'left'
              ? varPositionLeft
              : banner.position === 'rigth'
              ? varPositionRight
              : varPositionLeft;

          return (
            <SwiperSlide key={idx}>
              <div
                className={styles.backgroundBanner}
                style={{
                  backgroundImage: `url(${backgroundImage})`,
                }}
              >
                <ContentTag>
                  <div
                    className={clsx(styles.bannerContent)}
                    style={{ ...positionCurrent, color: banner.textColor }}
                  >
                    <div>
                      <h2 style={{ fontSize: fontSize }}>{banner.title}</h2>

                      {banner.buttonName && banner.buttonPath && (
                        <Link href={banner.buttonPath}>
                          <button
                            className={styles.bannerButton}
                            style={{ color: banner.textColor }}
                          >
                            {banner.buttonName}
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                </ContentTag>
              </div>
            </SwiperSlide>
          );
        })}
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
              {String(banners.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
