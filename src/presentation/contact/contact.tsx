'use client';

import {
  BannerStaticTag,
  ButtonTag,
  ContentTag,
  RDStationFormTag,
} from '@/components';
import styles from './contact.module.scss';
import Link from 'next/link';

function ContactComponent() {
  return (
    <>
      <BannerStaticTag
        backgroundColor="#1947B8"
        title="Fale Conosco"
        content={
          <RDStationFormTag formId="formulario-contato-867fec0d8c9224278a10" />
        }
      />
      <ContentTag>
        <section className={styles.contentPrivacy}>
          <div className={styles.myPrivacy}>
            <h2>Minha Privacidade</h2>
            <p>
              A Lei de Proteção de Dados (LGPD) – Lei nº 13.709/2018, é a
              legislação brasileira que regula as atividades de tratamento de
              dados pessoais. Ela entrou em vigência em agosto de 2020. O
              intuito é criar um cenário de segurança jurídica, com a
              padronização de normas e práticas, a fim de promover a proteção
              dos dados pessoais de todo cidadão que esteja no território
              brasileiro
            </p>
            <p>
              Buscando a adequação à LGPD, a Teltec Data disponibilizou o e-mail{' '}
              <Link
                href="mailto:privacidade@teltecdata.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                privacidade@teltecdata.com.br
              </Link>{' '}
              para que o titular dos dados possa solicitar atualizações,
              solicitar informações, eliminar seus dados, entre outros pedidos.
            </p>

            <ButtonTag
              label="Política de Privacidade"
              path="/policy-security"
              size="sm"
              variant="primary"
            />
          </div>

          <div className={styles.signature}>
            <h2>Encarregado pelo Tratamento de Dados Pessoais</h2>

            <span>Cesar Schmitzhaus</span>
            <span>Diretor de Tecnologia e Inovação</span>
            <Link
              href="mailto:dpo@teltecdata.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              dpo@teltecdata.com.br
            </Link>
          </div>
        </section>
      </ContentTag>
    </>
  );
}

export default ContactComponent;
