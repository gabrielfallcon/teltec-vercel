import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-cms.module.scss';

function BannerCMSComponent() {
  return (
    <div className={styles.bannerContentCSM}>
      <h1>
        Transforme sua gestão em nuvem com segurança, eficiência e redução de
        custos
      </h1>

      <div className={styles.buttonBannerCMS}>
        <span>Conheça o Teltec (CMS) </span>
        <FiArrowRight size={18} color="#ffffff" />
      </div>
    </div>
  );
}

export default BannerCMSComponent;
