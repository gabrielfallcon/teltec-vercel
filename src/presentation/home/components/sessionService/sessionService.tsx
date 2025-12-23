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

function SessionServiceComponent() {
  const [slide, setSlide] = useState(0);
  const { redirectTo } = useRedirect();

  const nextSlide = () => setSlide(prev => Math.min(prev + 1, 1));
  const prevSlide = () => setSlide(prev => Math.max(prev - 1, 0));

  return (
    <section className={styles.sessionService}>
      <ContentTag>
        <h2 className={styles.title}>Serviços</h2>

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
                    <h3>Infraestrutura Cloud</h3>
                    <p>Migre com segurança para a nuvem com a Teltec Data.</p>
                    <IconFilesTag />
                  </div>

                  <div
                    className={styles.contentManager}
                    onClick={() =>
                      redirectTo('/service/gestao-de-custos-na-nuvem')
                    }
                  >
                    <h3>Gestão de Custos na Nuvem</h3>
                    <p>
                      Modernize sua operação com controle total de custos na
                      nuvem.
                    </p>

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
                    <h3>Dados e IA</h3>
                    <p>
                      Decisões inteligentes com dados e inteligência artificial
                    </p>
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
                    <h3>Ambiente de Trabalho Moderno</h3>
                    <p>
                      Produtividade, colaboração e experiência digital com
                      Microsoft 365
                    </p>
                    <IconAmbition />
                  </div>

                  <div
                    className={styles.contentCloud}
                    onClick={() =>
                      redirectTo('/service/seguranca-e-governanca')
                    }
                  >
                    <h3>Segurança e Governança</h3>
                    <p>
                      Proteja seus dados com inteligência e arquitetura Zero
                      Trust
                    </p>
                    <IconSecurity />
                  </div>
                </div>

                <div
                  className={styles.contentIA}
                  onClick={() => redirectTo('/service/inovacao-de-aplicacoes ')}
                >
                  <div>
                    <h3>Inovação de Aplicações</h3>
                    <p>
                      Agilidade e escalabilidade com desenvolvimento moderno no
                      Azure
                    </p>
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
