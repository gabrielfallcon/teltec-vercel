import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-ia.module.scss';

function BannerIAComponent() {
  return (
    <div className={styles.bannerContentCSM}>
      <span>Dados e IA</span>
      <h1>Transforme dados em decisões com inteligência aplicada</h1>

      <div className={styles.contentBtn}>
        <span className={styles.buttonBannerCMS}>Conheça </span>
        <div className={styles.contentIcon}>
          <FiArrowRight size={18} color="#121212" />
        </div>
      </div>
    </div>
  );
}

export default BannerIAComponent;
