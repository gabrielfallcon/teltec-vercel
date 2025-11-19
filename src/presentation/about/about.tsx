import { BannerStaticTag, ContentTag, TeltecIconTag } from '@/components';
import styles from './about.module.scss';
import { ProccessProps, TeltecValuesProps } from '@/app/about/constants/about';

interface AboutProps {
  listProccess: ProccessProps[];
  teltecValues: TeltecValuesProps[];
}

function AboutComponent({ listProccess, teltecValues }: AboutProps) {
  return (
    <>
      <BannerStaticTag
        backgroundColor="#fafafa"
        title="Quem Somos"
        description="Na Teltec Data, aceleramos a transformação digital com soluções completas: consultoria estratégica, infraestrutura sob medida, Cloud, IA, Cibersegurança, FinOps e Modern Work. Da implementação ao suporte contínuo, entregamos performance, segurança e inovação em cada etapa da jornada."
        colorTitle="#121212"
        colorDescription="#626262"
        grafismType="blue"
      />

      <section className={styles.contentProccess}>
        <ContentTag>
          <h2 className={styles.proccessTitle}>Como funciona nosso processo</h2>

          <div className={styles.proccessList}>
            {listProccess.map((p, i) => (
              <div className={styles.proccessContent} key={i}>
                <div className={styles.proccessItem}>
                  <img
                    className={styles.proccessIcon}
                    src={p.icon}
                    alt={p.info}
                  />

                  <p className={styles.proccessSummary}>{p.summary}</p>

                  <span className={styles.proccessInfo}>{p.info}</span>
                </div>

                <div className={styles.proccessArrowCircle}>
                  <img src="/assets/png/arrow-blue.png" alt="arrow" />
                </div>
              </div>
            ))}
          </div>
        </ContentTag>
      </section>

      <section className={styles.contentTeltecValues}>
        <ContentTag>
          {teltecValues.map((v, i) => (
            <div className={styles.itemValue} key={i}>
              <div className={styles.valuesIcon}>
                <TeltecIconTag />
              </div>

              <h4 className={styles.valuesTitle}>{v.title}</h4>
              <p className={styles.valuesDesc}>{v.description}</p>
            </div>
          ))}
        </ContentTag>
      </section>
    </>
  );
}

export default AboutComponent;
