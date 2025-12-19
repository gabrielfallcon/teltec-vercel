import styles from './banner.module.scss';

function BannerWorkComponent() {
  return (
    <section className={styles.contentBanner}>
      <div className={styles.contentText}>
        <h2>
          Junte-se ao nosso time de talentos e venha fazer parte da{' '}
          <strong>transformação digital!</strong>{' '}
        </h2>
      </div>
    </section>
  );
}

export default BannerWorkComponent;
