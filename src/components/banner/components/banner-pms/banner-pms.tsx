import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-pms.module.scss';

function BannerPMSComponent() {
  return (
    <div className={styles.bannerContentPMS}>
      <span>Infraestrutura Cloud</span>
      <h1>
        Migre para a nuvem com segurança, escalabilidade e suporte contínuo
      </h1>

      <div className={styles.contentBtn}>
        <span className={styles.buttonBannerCMS}>Conheça </span>
        <div className={styles.contentIcon}>
          <FiArrowRight size={18} color="#121212" />
        </div>
      </div>
    </div>
  );
}

export default BannerPMSComponent;
