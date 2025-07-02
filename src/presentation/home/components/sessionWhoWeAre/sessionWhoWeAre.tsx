'use client';

import Image from 'next/image';
import styles from './sessionWhoWeAre.module.scss';
import { Tag } from '@/components';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function SessionWhoWeAreComponent() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  const imageVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: { x: [-100, 15, 0], opacity: 1 },
  };

  const textVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: [100, -20, 0], opacity: 1 },
  };

  return (
    <section ref={ref} id="sobre" className={styles.sessionWhoWeAre}>
      <motion.div
        className={styles.imageContainer}
        variants={imageVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <Image
          alt="Quem somos"
          src="/assets/svg/QuemSomos.svg"
          width={671}
          height={100}
          className={styles.imgWhoWeAre}
        />
      </motion.div>

      <motion.div
        className={styles.textContainer}
        variants={textVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <div className={styles.sessionWhoWeAre__content}>
          <Tag>Quem somos</Tag>
          <h2>
            Conheça a <strong>Teltec Data</strong>
          </h2>
          <p>
            Somos especialistas na construção de ecossistemas digitais que
            impulsionam negócios e aceleram a transformação tecnológica.
            Integrada ao grupo Teltec Solutions, carregamos a solidez de mais de
            34 anos de experiência no mercado brasileiro de Tecnologia da
            Informação.
          </p>
          <p>
            Com expertise técnica, visão estratégica e parcerias globais,
            entregamos soluções personalizadas, escaláveis e de alto impacto.
            Nosso propósito é claro: transformar desafios em soluções concretas
            para potencializar o sucesso com por meio da tecnologia.
          </p>
          <p>
            <strong>Somos os parceiros da sua evolução digital!</strong>
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default SessionWhoWeAreComponent;
