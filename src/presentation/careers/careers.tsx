import { ButtonTag, CardTag, ContentTag } from '@/components';
import { BannerWorkTag } from './components/banner';
import styles from './careers.module.scss';

import { listSquadProps, listStepJobs, listValues } from './constants';
import { CarrersSliderTag } from './components/slider';
import { CarrersContentTag } from './components/carrers-content';
import { CareersWrapper } from '@/interfaces/gupy';

interface CareersProps {
  careers: CareersWrapper;
}

function CareersComponent({ careers }: CareersProps) {
  return (
    <main>
      <header className={styles.contentHeader}>
        <ContentTag>
          <ul className={styles.headerList}>
            <li>
              <a href="#carrers">Carreiras</a>
            </li>
            <li>
              <a href="#work">Porque trabalhar conosco?</a>
            </li>
            <li>
              <a href="#values">Valores</a>
            </li>
            <li>
              <a href="#proccess">Processo Seletivo</a>
            </li>
            <li>
              <a href="#testimony">Depoimentos</a>
            </li>
            <li>
              <a href="#jobs">Vagas</a>
            </li>
            <li>
              <a href="#report">Relatório</a>
            </li>
            <li>
              <a href="#partners">Parceiros</a>
            </li>
          </ul>
        </ContentTag>
      </header>
      <BannerWorkTag />

      <section id="carrers" className={styles.contentWork}>
        <ContentTag>
          <p className={styles.descriptionWork}>
            A Teltec Data é especialista na construção de ecossistemas digitais
            que impulsionam negócios e aceleram a transformação tecnológica.
            Integrada ao grupo Teltec Solutions, carrega a solidez de mais de 34
            anos de experiência no mercado brasileiro de Tecnologia da
            Informação.
          </p>

          <div className={styles.contentWorkBtn}>
            <h2>
              Nossa equipe é formada por profissionais que têm o desejo de
              sempre ir além, para transformar vidas e negócios!
            </h2>

            <ButtonTag
              label="Confira nossas vagas e cadastre seu currículo!"
              size="lg"
              variant="primary"
              path="#jobs"
            />
          </div>
        </ContentTag>
      </section>

      <section id="work" className={styles.contentSquadPropsList}>
        <ContentTag>
          <h2 className={styles.squadTitle}>
            Por que se juntar a nossa equipe?
          </h2>
          <div className={styles.contentWrapCards}>
            {listSquadProps.map((value, index) => (
              <CardTag
                key={index}
                title={value.title}
                description={value.subtitle}
                id={`${value}-${index}`}
                logo={value?.icon}
                hoverCardColor="#00A1BC"
                hoverTextColor="#fafafa"
                button={value.button && value.button}
              />
            ))}
          </div>
        </ContentTag>
      </section>

      <section id="values" className={styles.contentListValues}>
        <ContentTag>
          <h2 className={styles.titleValue}>Nossos Valores</h2>

          <div className={styles.contentCardValues}>
            {listValues.map((v, i) => (
              <div key={i} className={styles.contentValueItem}>
                <p>{v.step}</p>

                {v.description}
              </div>
            ))}
          </div>
        </ContentTag>
      </section>

      <section id="proccess" className={styles.contentStepJob}>
        <ContentTag>
          <div className={styles.contentStepJobTitle}>
            <h2 className={styles.titleStepJob}>Processo Seletivo</h2>
            <span>
              Conte com nosso time de Talent Acquisition do início ao fim.
            </span>
          </div>

          <div className={styles.contentCardStepJob}>
            {listStepJobs.map((s, i) => (
              <div key={i} className={styles.contentStepJobItem}>
                <p>Etapa {i + 1}:</p>

                <span>{s.step}</span>
              </div>
            ))}
          </div>

          <ButtonTag
            label="Confira Nossas Vagas >"
            size="md"
            variant="primary"
            path="#jobs"
          />
        </ContentTag>
      </section>

      <CarrersSliderTag />

      <CarrersContentTag careers={careers} />

      <section id="report" className={styles.contentGPTW}>
        <ContentTag>
          <div className={styles.contentText}>
            <h2>
              Quer conhecer nosso dia a dia? Acompanhe nosso LinkedIn e faça
              parte de uma empresa GPTW
            </h2>

            <ButtonTag
              label="Acessar"
              size="md"
              variant="primary"
              path="https://www.linkedin.com/company/teltec-data/"
            />
          </div>

          <div className={styles.contentImgGPTW}>
            <img
              src="/assets/png/Selo-Ranking-Santa-Catarina-2025.png"
              alt="Microsoft e AWS"
              className={styles.imgGPTW}
            />

            <img
              src="/assets/png/Selo-Ranking-Tecnologia-2025.png"
              alt="images"
              className={styles.imgGPTW}
            />
          </div>
        </ContentTag>
      </section>

      <section id="partners" className={styles.contentCertification}>
        <ContentTag>
          <img src="/assets/png/patner-solutions.png" alt="Microsoft e AWS" />

          <img src="/assets/png/certifications-microsoft.png" alt="images" />
        </ContentTag>
      </section>
    </main>
  );
}

export default CareersComponent;
