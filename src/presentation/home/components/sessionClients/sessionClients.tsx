'use client';

import Image from 'next/image';
import styles from './sessionClients.module.scss';
import clsx from 'clsx';
import { ContentTag } from '@/components';
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import { useEffect, useRef } from 'react';

function CountUp({ to }: { to: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.floor(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, {
        duration: 2,
        ease: 'easeOut',
      });

      return controls.stop;
    } else {
      count.set(0); // reset ao sair da tela
    }
  }, [isInView, to, count]);

  return (
    <strong ref={ref} className={styles.numberCount}>
      +<motion.strong>{rounded}</motion.strong>
    </strong>
  );
}

function SessionClientsComponents() {
  return (
    <section id="partner" className={styles.sessionClients}>
      <ContentTag>
        <div className={clsx(styles.content, styles.clientsContent)}>
          <div className={styles.sessionClientItem}>
            <span>Clientes</span>

            <CountUp to={1000} />

            <p>
              Time multidisciplinar formado por especialistas comprometidos com
              a excelência em cada entrega.
            </p>

            <Image
              alt="clientes"
              src="/assets/svg/Clientes.svg"
              width={100}
              height={100}
            />
          </div>

          <div className={styles.sessionClientItem}>
            <span>Certificações</span>

            <CountUp to={400} />

            <p>
              Time multidisciplinar formado por especialistas comprometidos com
              a excelência em cada entrega.
            </p>

            <Image
              alt="certificações"
              src="/assets/svg/Certificacao.svg"
              width={100}
              height={100}
            />
          </div>

          <div className={styles.sessionClientItem}>
            <span>Horas de Projeto</span>

            <CountUp to={180000} />

            <p>
              Time multidisciplinar formado por especialistas comprometidos com
              a excelência em cada entrega.
            </p>

            <Image
              alt="Horas de projeto"
              src="/assets/svg/Projetos.svg"
              width={100}
              height={100}
            />
          </div>
        </div>
      </ContentTag>

      <Image
        alt="animation"
        src="/assets/png/branding-blue-client.png"
        height={734}
        width={1048}
        className={styles.imgBrandingBlue}
      />
      <Image
        alt="animation"
        src="/assets/png/branding-gray-client-01.png"
        height={734}
        width={1048}
        className={styles.imgBrandingGray}
      />
    </section>
  );
}

export default SessionClientsComponents;
