'use client';

import { ButtonTag, CardTag, ContentTag } from '@/components';
import { BannerWorkTag } from './components/banner';
import styles from './careers.module.scss';

import { listSquadProps, listStepJobs, listValues } from './constants';
import { CarrersSliderTag } from './components/slider';
import { CarrersContentTag } from './components/carrers-content';
import { CareersWrapper } from '@/interfaces/gupy';
import { useTranslations } from 'next-intl';

interface CareersProps {
  careers: CareersWrapper;
}

function CareersComponent({ careers }: CareersProps) {
  const t = useTranslations('Careers');
  return (
    <main>
      <header className={styles.contentHeader}>
        <ContentTag>
          <ul className={styles.headerList}>
            <li>
              <a href="#carrers">{t('contentHeader.careers')}</a>
            </li>
            <li>
              <a href="#work">{t('contentHeader.work')}</a>
            </li>
            <li>
              <a href="#values">{t('contentHeader.values')}</a>
            </li>
            <li>
              <a href="#proccess">{t('contentHeader.proccess')}</a>
            </li>
            <li>
              <a href="#testimony">{t('contentHeader.testimony')}</a>
            </li>
            <li>
              <a href="#jobs">{t('contentHeader.jobs')}</a>
            </li>
            <li>
              <a href="#report">{t('contentHeader.report')}</a>
            </li>
            <li>
              <a href="#partners">{t('contentHeader.partners')}</a>
            </li>
          </ul>
        </ContentTag>
      </header>
      <BannerWorkTag />

      <section id="carrers" className={styles.contentWork}>
        <ContentTag>
          <p className={styles.descriptionWork}>{t('descriptionWork')}</p>

          <div className={styles.contentWorkBtn}>
            <h2>{t('squadInfo.title')}</h2>

            <ButtonTag
              label={t('squadInfo.button')}
              size="lg"
              variant="primary"
              path="#jobs"
            />
          </div>
        </ContentTag>
      </section>

      <section id="work" className={styles.contentSquadPropsList}>
        <ContentTag>
          <h2 className={styles.squadTitle}>{t('work.title')}</h2>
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
          <h2 className={styles.titleValue}>{t('values.title')}</h2>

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
            <h2 className={styles.titleStepJob}>{t('proccess.title')}</h2>
            <span>{t('proccess.info')}</span>
          </div>

          <div className={styles.contentCardStepJob}>
            {listStepJobs.map((s, i) => (
              <div key={i} className={styles.contentStepJobItem}>
                <p>
                  {' '}
                  {t('proccess.step')} {i + 1}:
                </p>

                <span>{s.step}</span>
              </div>
            ))}
          </div>

          <ButtonTag
            label={t('proccess.btn')}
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
            <h2>{t('report.title')}</h2>

            <ButtonTag
              label={t('report.button')}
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
