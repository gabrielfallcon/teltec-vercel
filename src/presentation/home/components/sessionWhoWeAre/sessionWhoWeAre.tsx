'use client';

import { ContentTag, Tag } from '@/components';
// import Image from 'next/image';
import styles from './sessionWhoWeAre.module.scss';
// import { motion, useInView } from 'framer-motion';
// import { useRef } from 'react';
// import { RichTextBlock } from '@/interfaces/post';
// import { richTextToHTML } from '@/utils/format';

// interface WhoWeAreProps {
//   title: string;
//   description: RichTextBlock[];
// }

// function SessionWhoWeAreComponent({ description, title }: WhoWeAreProps) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { amount: 0.5 });

//   const imageVariants = {
//     hidden: { x: -100, opacity: 0 },
//     visible: { x: [-100, 15, 0], opacity: 1 },
//   };

//   const textVariants = {
//     hidden: { x: 100, opacity: 0 },
//     visible: { x: [100, -20, 0], opacity: 1 },
//   };

//   const htmlContent = richTextToHTML(description ?? '');

//   return (
//     <section ref={ref} id="sobre" className={styles.sessionWhoWeAre}>
//       <motion.div
//         className={styles.imageContainer}
//         variants={imageVariants}
//         initial="hidden"
//         animate={isInView ? 'visible' : 'hidden'}
//         transition={{ duration: 1, ease: 'easeOut' }}
//       >
//         <Image
//           alt="Quem somos"
//           src="/assets/jpg/QuemSomos.jpg"
//           width={671}
//           height={100}
//           className={styles.imgWhoWeAre}
//         />
//       </motion.div>

//       <motion.div
//         className={styles.textContainer}
//         variants={textVariants}
//         initial="hidden"
//         animate={isInView ? 'visible' : 'hidden'}
//         transition={{ duration: 1, ease: 'easeOut' }}
//       >
//         <div className={styles.sessionWhoWeAre__content}>
//           <Tag>Quem somos</Tag>
//           <h2>{title}</h2>

//           <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
//         </div>
//       </motion.div>
//     </section>
//   );
// }

// export default SessionWhoWeAreComponent;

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
            <li className={styles.itemBusiness}>
              <img src="/assets/png/users.png" alt="Clientes" />

              <div className={styles.boxText}>
                <span>Clientes</span>

                <h4>+ 1.000</h4>

                <p>
                  Time multidisciplinar formado por especialistas comprometidos
                  com a excelência em cada entrega.
                </p>
              </div>
            </li>
            <li className={styles.itemBusiness}>
              <img
                src="/assets/png/mouse-pointer-click.png"
                alt="Horas de Projeto"
              />

              <div className={styles.boxText}>
                <span>Horas de Projeto</span>

                <h4>+ 180.000</h4>

                <p>
                  Time multidisciplinar formado por especialistas comprometidos
                  com a excelência em cada entrega.
                </p>
              </div>
            </li>
            <li className={styles.itemBusiness}>
              <img src="/assets/png/rocket.png" alt="Certificações" />

              <div className={styles.boxText}>
                <span>Certificações</span>

                <h4>+ 400</h4>

                <p>
                  Time multidisciplinar formado por especialistas comprometidos
                  com a excelência em cada entrega.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className={styles.contentValues}>
          <p className={styles.info}>
            Em todos os setores, reunimos expertise, inovação e proximidade para
            acelerar a evolução dos nossos clientes com tecnologia que faz
            sentido — com estratégia, simplicidade e execução que entregam
            resultado.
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
