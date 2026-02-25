'use client';
import { useState } from 'react';
import { ContentTag } from '@/components';
import styles from './sessionService.module.scss';
import { IconFilesTag, IconTechTag } from './components';
import { IconInovation } from '@/components/lottie/inovation';
import { IconSecurity } from '@/components/lottie';
import { IconAmbition } from '@/components/lottie/ambition';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import clsx from 'clsx';
import { useRedirect } from '@/hooks/useRedirect';
import { useTranslations } from 'next-intl';

function SessionServiceComponent() {
  const [slide, setSlide] = useState(0);
  const { redirectTo } = useRedirect();
  const t = useTranslations('Home');

  const nextSlide = () => setSlide(prev => Math.min(prev + 1, 1));
  const prevSlide = () => setSlide(prev => Math.max(prev - 1, 0));

  return (
    <section className={styles.sessionService}>
      <ContentTag>
        <h2 className={styles.title}>{t('service.title')}</h2>

        <div className={styles.sliderWrapper}>
          <div
            className={styles.slider}
            style={{ transform: `translateX(-${slide * 100}%)` }}
          >
            {/* SLIDE 1 */}
            <div className={styles.contentSlider}>
              <div className={styles.contentService}>
                <div>
                  <div
                    className={styles.contentCloud}
                    onClick={() => redirectTo('/service/infraestrutura-cloud')}
                  >
                    <h3>{t('service.slide01.contentCloud.title')}</h3>
                    <p>{t('service.slide01.contentCloud.info')}</p>
                    <IconFilesTag />
                  </div>

                  <div
                    className={styles.contentManager}
                    onClick={() =>
                      redirectTo('/service/gestao-de-custos-na-nuvem')
                    }
                  >
                    <h3>{t('service.slide01.contentManager.title')}</h3>
                    <p>{t('service.slide01.contentManager.info')}</p>

                    <img
                      src="/assets/png/phone-service.png"
                      alt="Gestão de Custos na Nuvem"
                    />
                  </div>
                </div>

                <div
                  className={styles.contentIA}
                  onClick={() => redirectTo('/service/dados-e-ia')}
                >
                  <div>
                    <h3>{t('service.slide01.contentIa.title')}</h3>
                    <p>{t('service.slide01.contentIa.info')}</p>
                  </div>
                  <IconTechTag />
                </div>
              </div>
            </div>

            {/* SLIDE 2 */}
            <div className={styles.contentSlider}>
              <div className={styles.contentService}>
                <div>
                  <div
                    className={styles.contentManager}
                    onClick={() =>
                      redirectTo('/service/ambiente-de-trabalho-moderno ')
                    }
                  >
                    <h3>{t('service.slide02.modernWork.title')}</h3>
                    <p>{t('service.slide02.modernWork.info')}</p>
                    <IconAmbition />
                  </div>

                  <div
                    className={styles.contentCloud}
                    onClick={() =>
                      redirectTo('/service/seguranca-e-governanca')
                    }
                  >
                    <h3>{t('service.slide02.security.title')}</h3>
                    <p>{t('service.slide02.security.info')}</p>
                    <IconSecurity />
                  </div>
                </div>

                <div
                  className={styles.contentIA}
                  onClick={() => redirectTo('/service/inovacao-de-aplicacoes ')}
                >
                  <div>
                    <h3>{t('service.slide02.applications.title')}</h3>
                    <p>{t('service.slide02.applications.info')}</p>
                  </div>
                  <IconInovation />
                </div>
              </div>
            </div>
          </div>

          {/* ARROWS */}
          {slide === 0 && (
            <div className={clsx(styles.contentArrow, styles.arrowRight)}>
              <FiChevronRight onClick={nextSlide} size={50} color="#fafafa" />
            </div>
          )}

          {slide === 1 && (
            <div className={clsx(styles.contentArrow, styles.arrowLeft)}>
              <FiChevronLeft onClick={prevSlide} size={50} color="#fafafa" />
            </div>
          )}
        </div>
      </ContentTag>
    </section>
  );
}

export default SessionServiceComponent;
