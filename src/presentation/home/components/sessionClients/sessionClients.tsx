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
import { ClientProps } from '@/interfaces/home';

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

interface ClientsComponentProps {
  clientList: ClientProps[];
}

function SessionClientsComponents({ clientList }: ClientsComponentProps) {
  return (
    <section id="partner" className={styles.sessionClients}>
      <ContentTag>
        <div className={clsx(styles.content, styles.clientsContent)}>
          {clientList.map((client, index) => (
            <div key={index} className={styles.sessionClientItem}>
              <span>{client.titulo}</span>

              <CountUp to={client.numeros} />

              <p>{client.info}</p>

              <Image
                alt={client.titulo}
                src={client.path}
                width={100}
                height={100}
              />
            </div>
          ))}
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
