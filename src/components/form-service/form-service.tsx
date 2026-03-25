'use client';
import Image from 'next/image';
import { ContentTag } from '../content';
import styles from './form-service.module.scss';
import { RDStationFormTag } from '../rdStationForm';
import { useTranslations } from 'next-intl';

interface FormServiceProps {
  formId: string;
}

function FormServiceComponent({ formId }: FormServiceProps) {
  const t = useTranslations('ServiceDetail');

  return (
    <div id="contato-service" className={styles.formServiceWrapper}>
      <ContentTag>
        <div className={styles.contentFormService}>
          <div className={styles.descriptionFormService}>
            <h2>
              {t('formservice.text01')}{' '}
              <strong>{t('formservice.strong')}</strong>{' '}
              {t('formservice.text02')}
            </h2>
          </div>
          <RDStationFormTag formId={formId} />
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
