'use client';
import Image from 'next/image';
import { ContentTag } from '../content';
import { ServiceFormTag } from './components';
import styles from './form-service.module.scss';

function FormServiceComponent() {
  return (
    <div id="contato-service" className={styles.formServiceWrapper}>
      <ContentTag>
        <div className={styles.contentFormService}>
          <div className={styles.descriptionFormService}>
            <h2>
              Fale com um <strong>especialista</strong> e entenda como
              implementar esse serviço no seu negocio
            </h2>
          </div>

          <ServiceFormTag />
        </div>
      </ContentTag>

      <Image
        alt="animation"
        src="/assets/png/branding-gray-form.png"
        width={626}
        height={438}
        className={styles.imgBrandingForm}
      />
    </div>
  );
}

export default FormServiceComponent;
