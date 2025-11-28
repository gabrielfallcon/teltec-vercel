import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-cms.module.scss';

function BannerCMSComponent() {
  return (
    <div className={styles.bannerContentCSM}>
      <span>FinOps</span>
      <h1>Controle seus custos na nuvem com inteligência e estratégia</h1>

      <div className={styles.contentBtn}>
        <span className={styles.buttonBannerCMS}>Conheça </span>
        <div className={styles.contentIcon}>
          <FiArrowRight size={18} color="#121212" />
        </div>
      </div>
    </div>
  );
}

export default BannerCMSComponent;
