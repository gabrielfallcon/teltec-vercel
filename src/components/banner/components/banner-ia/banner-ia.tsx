import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-ia.module.scss';

function BannerIAComponent() {
  return (
    <div className={styles.bannerContentCSM}>
      <h1>Transforme dados em decisões com inteligência aplicada</h1>

      <div className={styles.buttonBannerCMS}>
        <span>Conheça </span>
        <FiArrowRight size={18} color="#ffffff" />
      </div>
    </div>
  );
}

export default BannerIAComponent;
