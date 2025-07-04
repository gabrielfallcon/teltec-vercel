import { FiArrowRight } from 'react-icons/fi';
import styles from './banner-porsche.module.scss';
import Image from 'next/image';

function BannerPorscheComponent() {
  return (
    <div className={styles.bannerContentPorsche}>
      <Image
        alt="parcerias"
        src="/assets/png/parceiros-porsche.png"
        height={80}
        width={600}
        className={styles.imgPorsche}
      />
      <span>Tecnologia e performance lado a lado</span>

      <Image
        alt="Bandeira Porsche"
        src="/assets/png/bandeira-porsche.png"
        height={80}
        width={80}
        className={styles.imgBandeiraPorsche}
      />
      <div className={styles.buttonBannerPMS}>
        <span>Saiba mais </span>
        <FiArrowRight size={18} color="#ffffff" />
      </div>
    </div>
  );
}

export default BannerPorscheComponent;
