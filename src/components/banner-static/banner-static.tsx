import Image from 'next/image';
import styles from './banner-static.module.scss';
import { FiPlus } from 'react-icons/fi';

interface IBannerStaticProps {
  logo?: string;
  title: string;
  description?: string;
  content?: React.ReactNode;
  backgroundColor: string;
  colorTitle?: string;
  colorDescription?: string;
  grafismType?: 'blue' | 'default';
  toImage?: boolean;
  src?: string;
}

function BannerStaticComponent({ ...props }: IBannerStaticProps) {
  const styleTitle = {
    color: props.colorTitle,
  };
  const styleDesc = {
    color: props.colorDescription,
  };

  return (
    <section
      style={{ backgroundColor: props.backgroundColor }}
      className={styles.contentBanner}
    >
      <div className={styles.blockText}>
        {props.logo && (
          <div className={styles.imgBoxIcons}>
            <div>
              <Image
                alt={props.title}
                src={props.logo as string}
                width={18}
                height={18}
              />
            </div>
            <div>
              <Image
                alt={props.title}
                src={props.logo as string}
                width={18}
                height={18}
              />
            </div>
            <div>
              <Image
                alt={props.title}
                src={props.logo as string}
                width={18}
                height={18}
              />
            </div>
            <div>
              <Image
                alt={props.title}
                src={props.logo as string}
                width={18}
                height={18}
              />
            </div>
            <div>
              <FiPlus />
            </div>
          </div>
        )}
        <h1 className={styles.title} style={styleTitle}>
          {props.title}
        </h1>
        {props.description && (
          <p className={styles.description} style={styleDesc}>
            {props.description}
          </p>
        )}
      </div>
      {!props.toImage && props.content && (
        <div className={styles.form}>{props.content}</div>
      )}

      {props.toImage && (
        <img className={styles.img} src={props.src} alt="Image" />
      )}

      {!props.toImage && props.grafismType === 'blue' ? (
        <Image
          alt="branding"
          src="/assets/png/grafism-teltec-blue.png"
          height={545}
          width={687}
          className={styles.bannerBrandingBlue}
        />
      ) : (
        <Image
          alt="branding"
          src="/assets/png/branding-partner.png"
          height={606}
          width={788}
          className={styles.bannerBrandingPartner}
        />
      )}
    </section>
  );
}

export default BannerStaticComponent;
