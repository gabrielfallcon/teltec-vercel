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

      <div className={styles.clientGrid} aria-label={t('title')}>
        {clientList.map((client, index) => (
          <div className={styles.clientLogo} key={`${client.path}-${index}`}>
            <img src={client.path} alt={`Logo de cliente ${index + 1}`} />
          </div>
        ))}
      </div>
      <svg className={styles.sectionLink} viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 45h420c48 0 48-28 96-28h168c48 0 48 28 96 28h420"/><circle cx="420" cy="45" r="4"/><circle cx="780" cy="45" r="4"/></svg>
    </section>
  );
}

export default SessionClientsComponents;
