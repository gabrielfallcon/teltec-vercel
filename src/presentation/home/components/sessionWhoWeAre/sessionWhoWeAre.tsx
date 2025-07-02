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
            A Teltec Data é uma empresa brasileira de tecnologia que acredita no
            poder da transformação digital como motor de crescimento. Com um
            time curioso, colaborativo e empenhado em resolver problemas,
            desenvolvemos soluções sob medida para cada desafio, porque
            entendemos que cada caso é único.
          </p>
          <p>
            Mais do que entregar tecnologia, modernização de legado, queremos
            construir relações duradouras e entregar resultados que realmente
            façam sentido. Estamos lado a lado com nossos clientes em cada passo
            da jornada, ajudando a tornar seus negócios mais ágeis, preparados e
            com espaço para evolução.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default SessionWhoWeAreComponent;
