'use client';

import {
  BannerStaticTag,
  ButtonTag,
  ContentTag,
  RDStationFormTag,
} from '@/components';
import styles from './contact.module.scss';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useFormLocale } from '@/hooks/useFormLocale';

function ContactComponent() {
  const t = useTranslations('Contact');

  const resultFormLocale = useFormLocale({
    en: 'formulario-contato-en-9a75f2d1e05c6cd412b4',
    pt: 'formulario-contato-867fec0d8c9224278a10',
    es: 'formulario-contato-esp-63153fc21b0fec940be9',
  });

  return (
    <>
      <BannerStaticTag
        backgroundColor="#1947B8"
        title={t('banner.title')}
        content={<RDStationFormTag formId={resultFormLocale} />}
      />
      <ContentTag>
        <section className={styles.contentPrivacy}>
          <div className={styles.myPrivacy}>
            <h2>{t('contentPrivacy.title')}</h2>
            <p>{t('contentPrivacy.description')}</p>
            <p>
              {t('contentPrivacy.info')}{' '}
              <Link
                href="mailto:privacidade@teltecdata.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                privacidade@teltecdata.com.br
              </Link>{' '}
              {t('contentPrivacy.info2')}
            </p>

            <ButtonTag
              label={t('contentPrivacy.button')}
              path="/policy-security"
              size="sm"
              variant="primary"
            />
          </div>

          <div className={styles.signature}>
            <h2>{t('contentPrivacy.signature.title')}</h2>

            <span>{t('contentPrivacy.signature.name')}</span>
            <span>{t('contentPrivacy.signature.position')}</span>
            <Link
              href="mailto:dpo@teltecdata.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              dpo@teltecdata.com.br
            </Link>
          </div>
        </section>
      </ContentTag>
    </>
  );
}

export default ContactComponent;
