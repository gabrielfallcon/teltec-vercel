import styles from './thanks.module.scss';

function ThanksComponent() {
  return (
    <section className={styles.thanks}>
      <h2>Obrigado</h2>
      <p>
        Sua mensagem foi enviada com sucesso. Em breve entraremos em contato.
      </p>
    </section>
  );
}

export default ThanksComponent;
