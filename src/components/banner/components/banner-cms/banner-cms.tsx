import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-cms.module.scss';

function BannerCMSComponent() {
  return (
    <div className={styles.bannerContentCSM}>
      <h1>Controle seus custos na nuvem com inteligência e estratégia</h1>

      <div className={styles.buttonBannerCMS}>
        <span>Conheça </span>
        <FiArrowRight size={18} color="#ffffff" />
      </div>
    </div>
  );
}

export default BannerCMSComponent;
