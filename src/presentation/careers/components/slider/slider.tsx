'use client';

import 'swiper/css';
import 'swiper/css/navigation';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import styles from './slider.module.scss';
import { useRef, useState, useEffect } from 'react';
import { ContentTag } from '@/components';
import clsx from 'clsx';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { useTranslations } from 'next-intl';

function SliderCarrersCompent() {
  const t = useTranslations('Careers');
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const imagesSlider = t.raw('testimony.slider');
  const [progressBars, setProgressBars] = useState<number[]>(() =>
    imagesSlider.map(() => 0)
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

  // efeito que reage à mudança de activeIndex (swiper.realIndex)
  useEffect(() => {
    const newIndex = activeIndex;
    const lastIndex = lastIndexRef.current;
    const total = imagesSlider.length;

    // detectar loop reset (ex: last -> 0)
    const isLoopReset = lastIndex === total - 1 && newIndex === 0;

    if (isLoopReset) {
      // zera todas as barras e reinicia o progresso do index 0
      clearAllIntervals();
      setProgressBars(() => imagesSlider.map(() => 0));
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
  }, [activeIndex, imagesSlider.length]);

  return (
    <section id="testimony" className={styles.bannerWrapper}>
      <ContentTag>
        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          loop
          autoplay={{ delay: 4000 }}
          onSwiper={swiper => (swiperRef.current = swiper)}
          onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
          className={styles.swiper}
        >
          {imagesSlider.map((image, idx) => (
            <SwiperSlide key={idx}>
              <div className={styles.contentBanner}>
                <img
                  src={image.src}
                  alt={image.autor}
                  className={styles.imageSlider}
                />
                <div className={styles.contentText}>
                  <p>{image.summary}</p>

                  <div className={styles.contentAutor}>
                    <h4>{image.autor}</h4>
                    <span>{image.job}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.contentArrow}>
          <button
            className={clsx(styles.arrow, styles.arrowPrev)}
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <FiChevronLeft color="#626262" size={32} />
          </button>
          <button
            className={clsx(styles.arrow, styles.arrowNext)}
            onClick={() => swiperRef.current?.slideNext()}
          >
            <FiChevronRight color="#626262" size={32} />
          </button>
        </div>

        {/* Progress bars (uma por slide) */}
        <div className={styles.progressBarsWrapper}>
          {imagesSlider.map((_, idx) => (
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
      </ContentTag>
    </section>
  );
}

export default SliderCarrersCompent;
