'use client';

import { ContentTag, Tag } from '@/components';
// import Image from 'next/image';
import styles from './sessionWhoWeAre.module.scss';
import {
  useMotionValue,
  useTransform,
  useInView,
  animate,
  motion,
} from 'framer-motion';
import { useRef, useEffect } from 'react';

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
    <h4 ref={ref}>
      +<motion.strong>{rounded}</motion.strong>
    </h4>
  );
}

interface ClientProps {
  path: string;
  title: string;
  info: string;
  numbers: number;
}

const clientList: ClientProps[] = [
  {
    title: 'Clientes',
    info: 'Atuamos com clientes de todos os portes e setores, oferecendo soluções em nuvem, dados e IA com impacto real.',
    numbers: 1000,
    path: '/assets/png/users.png',
  },
  {
    title: 'Horas de Projeto',
    info: 'Horas dedicadas a projetos estratégicos, nossa equipe atua com metodologia própria e foco em resultados reais.',
    numbers: 180000,
    path: '/assets/png/mouse-pointer-click.png',
  },
  {
    title: 'Certificações',
    info: 'Especializações em migração de Windows Server, SQL Server e bancos de dados Linux/Open Source para Azure Essas conquistas garantem qualidade, segurança e excelência em cada entrega.',
    numbers: 400,
    path: '/assets/png/rocket.png',
  },
];

function SessionWhoWeAreComponent() {
  return (
    <section className={styles.sessionWhoWeAre}>
      <ContentTag>
        <div className={styles.contentPartOne}>
          <div className={styles.contentDescription}>
            <Tag>Quem somos</Tag>

            <h2>
              Conheça a <strong>Teltec Data</strong>
            </h2>

            <p>
              Somos uma empresa brasileira de tecnologia que acredita no poder
              da transformação digital como motor de crescimento. Com um time
              curioso, colaborativo e empenhado em resolver problemas,
              desenvolvemos soluções sob medida para cada desafio, porque
              entendemos que cada caso é único.
            </p>

            <p>
              Mais do que entregar tecnologia, modernização de legado, queremos
              construir relações duradouras e entregar resultados que realmente
              façam sentido. Estamos lado a lado com nossos clientes em cada
              passo da jornada, ajudando a tornar seus negócios mais ágeis,
              preparados e com espaço para evolução.
            </p>
          </div>

          <ul className={styles.listBusinessResult}>
            {clientList.map((client, index) => (
              <li className={styles.itemBusiness} key={index}>
                <img alt={client.title} src={client.path} />

                <div className={styles.boxText}>
                  <span>{client.title}</span>

                  <CountUp to={client.numbers} />

                  <p>{client.info}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.contentValues}>
          <p className={styles.info}>
            Em todos os setores, reunimos expertise, inovação e proximidade para
            acelerar a evolução dos nossos clientes com tecnologia que gera
            valor, apoiada por estratégia, simplicidade e eficiência, em uma
            execução orientada a resultados.
          </p>

          <h3 className={styles.subtitle}>O que nos torna únicos.</h3>

          <ul className={styles.listValues}>
            <li className={styles.valueItem}>
              <span>Abordagem consultiva e humana</span>

              <p>
                Não empilhamos tecnologia. Cocriamos soluções que fazem sentido
                para o negócio, traduzindo o complexo em claro e priorizando o
                que gera impacto real.
              </p>
            </li>
            <li className={styles.valueItem}>
              <span>Metodologias proprietárias e governança</span>

              <p>
                Frameworks de entrega que combinam segurança, eficiência e
                previsibilidade. Do diagnóstico à sustentação, cada etapa tem
                métricas, SLAs e rituais de melhoria contínua.
              </p>
            </li>
            <li className={styles.valueItem}>
              <span>Jornada completa</span>

              <p>
                Migração, Modernização, Sustentação, Otimização e Evolução
                cobrimos todas as fases, da estratégia ao run, para acelerar
                valor e reduzir riscos.
              </p>
            </li>
            <li className={styles.valueItem}>
              <span>Proximidade que vira velocidade</span>

              <p>
                Atendimento direto, linguagem simples e resposta rápida. Estamos
                lado a lado em cada fase, encurtando o caminho entre ideia,
                decisão e entrega.
              </p>
            </li>
          </ul>
        </div>
      </ContentTag>
    </section>
  );
}

export default SessionWhoWeAreComponent;
