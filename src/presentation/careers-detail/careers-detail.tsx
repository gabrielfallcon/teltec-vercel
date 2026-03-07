'use client';
import { ButtonTag, ContentTag, HtmlContent } from '@/components';
import styles from './careers-detail.module.scss';
import { CareersResponse } from '@/interfaces/gupy';
import { getCityAndState } from '@/utils/utils';
import { useTranslations } from 'next-intl';

interface CareersDetailProps {
  job: CareersResponse;
}

function CareersDetailCompent({ job }: CareersDetailProps) {
  const t = useTranslations('CareersDetail');

  const redirectToGupyJob = () => {
    const url = `https://teltecdata.gupy.io/jobs/${job.id}?jobBoardSource=gupy_public_page`;
    window.open(url, '_blank');
  };

  return (
    <>
      <section className={styles.carrersDetailWrapper}>
        <ContentTag>
          <div className={styles.contentResumeJob}>
            <h2>{job.name}</h2>

            {job.disabilities && <p>{t('pcdOpportunity')}</p>}

            <span>{t('local')}</span>
            <span>{getCityAndState(job.branchName)}</span>

            <ButtonTag
              label={t('applyNow')}
              size="md"
              variant="primary"
              onClick={redirectToGupyJob}
            />
          </div>

          <div className={styles.contentResponsability}>
            <div className={styles.item}>
              <span>{t('responsibilitiesAndAttributes')}</span>
              <HtmlContent html={job.responsibilities} />
            </div>

            <div className={styles.item}>
              <span>{t('requirementsAndQualifications')}</span>

              <HtmlContent html={job.prerequisites} />
            </div>
          </div>
        </ContentTag>
      </section>

      <section className={styles.benefitsWrapper}>
        <ContentTag>
          <div className={styles.contentBenefitsText}>
            <h2>{t('benefits.bestBenefits')}</h2>

            <p>{t('benefits.description')}</p>
          </div>

          <div className={styles.benefitsList}>
            {job.additionalInformation && (
              <HtmlContent html={job.additionalInformation} />
            )}
          </div>
        </ContentTag>
      </section>
    </>
  );
}

export default CareersDetailCompent;
