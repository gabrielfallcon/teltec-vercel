import { ButtonTag, ContentTag } from '@/components';
import styles from './carrers-content.module.scss';
import { CareersWrapper } from '@/interfaces/gupy';
import { htmlToPlainText } from '@/utils/text';

interface CareersProps {
  careers: CareersWrapper;
}

function CareersContentCompent({ careers }: CareersProps) {
  return (
    <section id="jobs" className={styles.carrersWrapper}>
      <ContentTag>
        <h2 className={styles.carrerTitle}>Vagas Abertas</h2>

        <div className={styles.contentCardCarrers}>
          {careers.results.map((c, i) => {
            const desc = htmlToPlainText(c.description);
            return (
              <div className={styles.carrerItem} key={i}>
                <h4 title={c.name}>{c.name}</h4>

                <span title={desc}>{desc}</span>

                <ButtonTag
                  label="Veja esta vaga"
                  size="md"
                  variant="primary"
                  path={`/careers/${c.id}`}
                />
              </div>
            );
          })}
        </div>
      </ContentTag>
    </section>
  );
}

export default CareersContentCompent;
