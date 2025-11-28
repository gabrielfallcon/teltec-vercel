'use client';

import styles from './sessionClients.module.scss';
import clsx from 'clsx';
import { ClientProps } from '@/interfaces/home';

interface ClientsComponentProps {
  clientList: ClientProps[];
}

function SessionClientsComponents({ clientList }: ClientsComponentProps) {
  return (
    <section id="partner" className={styles.sessionClients}>
      <h2>Nossos Clientes</h2>
      <div className={clsx(styles.content, styles.clientsContent)}>
        {clientList.map((client, index) => (
          <img src={client.path} alt="Cliente" key={index} />
        ))}
      </div>
    </section>
  );
}

export default SessionClientsComponents;
