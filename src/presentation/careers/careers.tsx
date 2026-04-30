'use client';

import { ButtonTag, CardTag, ContentTag } from '@/components';
import { BannerWorkTag } from './components/banner';
import styles from './careers.module.scss';

import { CarrersSliderTag } from './components/slider';
import { CarrersContentTag } from './components/carrers-content';
import { CareersResponse } from '@/interfaces/gupy';
import { useTranslations } from 'next-intl';

interface CareersProps {
  careers: CareersResponse[];
}

interface SquadProps {
  title: string;
  subtitle: string;
  icon: string;
  button?: { path: string; label: string };
}

function CareersComponent({ careers }: CareersProps) {
  const t = useTranslations('Careers');

  console.log(careers, 'inspection');

  const listSquadProps: SquadProps[] = [
    {
      icon: '/assets/icon/like.png',
      title: t('squad.culture.title'),
      subtitle: t('squad.culture.subtitle'),
    },
    {
      icon: '/assets/icon/partner.png',
      title: t('squad.hybrid.title'),
      subtitle: t('squad.hybrid.subtitle'),
    },
    {
      icon: '/assets/icon/pms03.png',
      title: t('squad.innovation.title'),
      subtitle: t('squad.innovation.subtitle'),
    },
    {
      icon: '/assets/icon/cms02.png',
      title: t('squad.certifications.title'),
      subtitle: t('squad.certifications.subtitle'),
    },
    {
      icon: '/assets/icon/work-hard.png',
      title: t('squad.workHard.title'),
      subtitle: t('squad.workHard.subtitle'),
    },
    {
      icon: '/assets/icon/rocket-work.png',
      title: t('squad.latam.title'),
      subtitle: t('squad.latam.subtitle'),
    },
    {
      icon: '/assets/icon/sprout.png',
      title: t('squad.esg.title'),
      subtitle: t('squad.esg.subtitle'),
      button: {
        label: t('squad.button'),
        path: '#jobs',
      },
    },
  ];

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
            {t.raw('weValues').map((v, i) => (
              <div key={i} className={styles.contentValueItem}>
                <p>{`0${i + 1}`}</p>

                <span>{v}</span>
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
            {t.raw('jobsSteps').map((s, i) => (
              <div key={i} className={styles.contentStepJobItem}>
                <p>
                  {' '}
                  {t('proccess.step')} {i + 1}:
                </p>

                <span>{s}</span>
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
