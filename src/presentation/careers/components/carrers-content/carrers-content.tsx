import { ButtonTag, ContentTag } from '@/components';
import styles from './carrers-content.module.scss';
import { CareersWrapper } from '@/interfaces/gupy';
import { htmlToPlainText } from '@/utils/text';
import { useTranslations } from 'next-intl';

interface CareersProps {
  careers: CareersWrapper;
}

function CareersContentCompent({ careers }: CareersProps) {
  const t = useTranslations('Careers');

  return (
    <section id="jobs" className={styles.carrersWrapper}>
      <ContentTag>
        <h2 className={styles.carrerTitle}>{t('careers.title')}</h2>

        <div className={styles.contentCardCarrers}>
          {careers.results.map((c, i) => {
            const desc = htmlToPlainText(c.description);
            const cleanDesc = desc?.replace(/&nbsp;/g, ' ');
            return (
              <div className={styles.carrerItem} key={i}>
                <h4>{c.name}</h4>

                <span>{cleanDesc}</span>

                <ButtonTag
                  label={t('careers.viewJob')}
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
