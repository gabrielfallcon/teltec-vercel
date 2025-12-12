import { ButtonTag, ContentTag } from '@/components';
import styles from './carrers.module.scss';

const carrersList = [
  {
    title: 'Nome da Vaga',
    desc: 'Se você sonha em fazer parte de uma equipé de engenharia',
  },
  {
    title: 'Nome da Vaga',
    desc: 'Se você sonha em fazer parte de uma equipé de engenharia',
  },
  {
    title: 'Nome da Vaga',
    desc: 'Se você sonha em fazer parte de uma equipé de engenharia',
  },
  {
    title: 'Nome da Vaga',
    desc: 'Se você sonha em fazer parte de uma equipé de engenharia',
  },
  {
    title: 'Nome da Vaga',
    desc: 'Se você sonha em fazer parte de uma equipé de engenharia',
  },
  {
    title: 'Nome da Vaga',
    desc: 'Se você sonha em fazer parte de uma equipé de engenharia',
  },
];

function CarrersCompent() {
  return (
    <section id="jobs" className={styles.carrersWrapper}>
      <ContentTag>
        <h2 className={styles.carrerTitle}>Vagas Abertas</h2>

        <div className={styles.contentCardCarrers}>
          {carrersList.map((c, i) => (
            <div className={styles.carrerItem} key={i}>
              <h4>{c.title}</h4>

              <span>{c.desc}</span>

              <ButtonTag label="Veja esta vaga" size="md" variant="primary" />
            </div>
          ))}
        </div>
      </ContentTag>
    </section>
  );
}

export default CarrersCompent;
