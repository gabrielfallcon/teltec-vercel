import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-pms.module.scss';
import Image from 'next/image';

function BannerPMSComponent() {
  return (
    <div className={styles.bannerContentPMS}>
      <h1>
        Gerencie suas soluções <br />
        <Image
          alt="Microsoft"
          src="/assets/svg/microsoft-6.svg"
          height={80}
          width={150}
          className={styles.imgPMS}
        />{' '}
        com <br /> segurança e eficiência
      </h1>

      <div className={styles.buttonBannerPMS}>
        <span>Conheça o Teltec (PMS) </span>
        <FiArrowRight size={18} color="#ffffff" />
      </div>
    </div>
  );
}

export default BannerPMSComponent;
