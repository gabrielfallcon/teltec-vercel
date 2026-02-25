'use client';

import { useTranslations } from 'next-intl';
import styles from './sessionClients.module.scss';
import { ClientProps } from '@/interfaces/home';

interface ClientsComponentProps {
  clientList: ClientProps[];
}

function SessionClientsComponents({ clientList }: ClientsComponentProps) {
  const t = useTranslations('Home.sessionClients');
  return (
    <section id="partner" className={styles.sessionClients}>
      <h2>{t('title')}</h2>

      <div className={styles.marqueeWrapper}>
        <div className={styles.marqueeContent}>
          {clientList.map((client, index) => (
            <img src={client.path} alt="Cliente" key={`a-${index}`} />
          ))}

          {/* DUPLICAÇÃO PARA LOOP INFINITO */}
          {clientList.map((client, index) => (
            <img src={client.path} alt="Cliente" key={`b-${index}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SessionClientsComponents;
