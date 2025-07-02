'use client';

import Image from 'next/image';
import { ButtonTag, ContentTag, Tag } from '@/components';
import clsx from 'clsx';
import { FiArrowRight } from 'react-icons/fi';
import styles from './sessionService.module.scss';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { useRouter } from 'next/navigation';

function SessionService() {
  const { isMobile } = useBreakpoint();
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  const { push } = useRouter();

  // Variantes para animação de imagem e texto
  const imageVariants = {
    hidden: { x: '100%', opacity: 0 }, // Imagem começa fora à direita
    visible: {
      x: 0,
      opacity: 1,
    },
  };

  const textVariants = {
    hidden: { x: '-100%', opacity: 0 }, // Texto começa fora à esquerda
    visible: {
      x: 0,
      opacity: 1,
    },
  };

  return (
    <section id="servicos" className={styles.sessionService} ref={ref}>
      <ContentTag>
        <div className={clsx(styles.content, styles.serviceContent)}>
          {/* Animação da imagem: sai da direita para a esquerda */}
          <motion.div
            className={styles.imgContainer}
            variants={imageVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{
              type: 'spring',
              stiffness: 100, // Maior rigidez
              damping: 25, // Amortecimento mais suave
              duration: 1, // Duração da animação
            }}
          >
            <Image
              alt="Nossos Serviços"
              src="/assets/svg/NossosServicos.svg"
              width={458}
              height={550}
              className={styles.imgService}
            />
          </motion.div>

          {/* Animação do texto: sai da esquerda para a direita */}
          <motion.div
            className={styles.serviceDescription}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{
              type: 'spring',
              stiffness: 100, // Maior rigidez
              damping: 25, // Amortecimento mais suave
              duration: 1, // Duração da animação
            }}
          >
            <Tag>O que oferecemos</Tag>

            <h2>
              Nossos <strong>serviços</strong>
            </h2>

            <p>
              Na Teltec Data, acreditamos que toda empresa carrega grandes
              possibilidades, e que a tecnologia certa, aplicada com
              inteligência, pode desbloquear esse potencial.
            </p>

            <p>
              Mais do que oferecer serviços no campo da tecnologia da
              informação, ajudamos organizações a romper limites antigos, ganhar
              velocidade, tomar decisões mais claras e responder ao novo com
              agilidade.
            </p>

            <ButtonTag
              label="Conhecer serviços"
              size={isMobile ? 'lg' : 'md'}
              variant="primary"
              icon={<FiArrowRight size={20} color="#fafafa" />}
              onClick={() => push('/service')}
            />
          </motion.div>
        </div>
      </ContentTag>
    </section>
  );
}

export default SessionService;
