import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-pms.module.scss';

function BannerPMSComponent() {
  return (
    <div className={styles.bannerContentPMS}>
      <h1>
        Migre para a nuvem com segurança, escalabilidade e suporte contínuo
      </h1>

      <div className={styles.buttonBannerPMS}>
        <span>Conheça</span>
        <FiArrowRight size={18} color="#ffffff" />
      </div>
    </div>
  );
}

export default BannerPMSComponent;
