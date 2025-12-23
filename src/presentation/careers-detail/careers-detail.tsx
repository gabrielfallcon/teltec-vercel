'use client';
import { ButtonTag, ContentTag, HtmlContent } from '@/components';
import styles from './careers-detail.module.scss';
import { CareersResponse } from '@/interfaces/gupy';
import { getCityAndState } from '@/utils/utils';

interface CareersDetailProps {
  job: CareersResponse;
}

function CareersDetailCompent({ job }: CareersDetailProps) {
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

            {job.disabilities && <p>Oportunidade também disponível para PCD</p>}

            <span>Local</span>
            <span>{getCityAndState(job.branchName)}</span>

            <ButtonTag
              label="Candidatar-se agora >"
              size="md"
              variant="primary"
              onClick={redirectToGupyJob}
            />
          </div>

          <div className={styles.contentResponsability}>
            <div className={styles.item}>
              <span>Responsabilidades e atribuições​​</span>
              <HtmlContent html={job.responsibilities} />
            </div>

            <div className={styles.item}>
              <span>Requisitos e qualificações​​​</span>

              <HtmlContent html={job.prerequisites} />
            </div>
          </div>
        </ContentTag>
      </section>

      <section className={styles.benefitsWrapper}>
        <ContentTag>
          <div className={styles.contentBenefitsText}>
            <h2>Os melhores benefícios só a gente tem!</h2>

            <p>
              Somos incansáveis na busca pela excelência e estamos sempre em
              busca de novas parcerias para proporcionar uma vida mais saudável
              e feliz a todos os nossos colaboradores.
            </p>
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
