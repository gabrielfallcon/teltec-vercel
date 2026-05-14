'use client';
// import { Partner } from '@/app/partner/partnerData';
import { ButtonTag, ContentTag, FormServiceTag, Tag } from '@/components';
import BannerStaticComponent from '@/components/banner-static/banner-static';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import clsx from 'clsx';
import Image from 'next/image';
import { FiArrowRight, FiPlus } from 'react-icons/fi';
import styles from './partner-detail.module.scss';
import { PartnerItemFromAPI } from '@/interfaces/partner';
import { getPartnerByType } from '@/utils/mappers';
import { richTextToHTML } from '@/utils/format';
import { useTranslations } from 'next-intl';
import { useFormLocale } from '@/hooks/useFormLocale';

interface IPartnerDetailProps {
  partners: PartnerItemFromAPI[];
  partnerName: string;
}

function PartnerDetailComponent({
  partnerName,
  partners,
}: IPartnerDetailProps) {
  const { isMobile } = useBreakpoint();
  const t = useTranslations('PartnerDetail');

  const resultFormLocale = useFormLocale({
    en: 'formulario-parceiros-en-942f32615e5c826c42da',
    pt: 'formulario-parceiros-33a6a05a682d3fb1a8e3',
    es: 'formulario-parceiros-esp-b0af33d669cde35dbeaf',
  });

  const partnerItem = getPartnerByType(partnerName, partners);

  const htmlContent01 = richTextToHTML(partnerItem?.bloco01Descricao ?? '');
  const htmlContent02 = richTextToHTML(
    partnerItem?.nossosServicosDescricao ?? ''
  );

  return (
    <main className={styles.detailWrapper}>
      <BannerStaticComponent
        backgroundColor="#F1511B"
        title={partnerItem?.titulo || ''}
        logo="/assets/png/microsoft-logo.png"
      />
      <section className={styles.contentStrategy}>
        <ContentTag>
          <div>
            <div className={styles.contentIcons}>
              <div className={styles.itemIcon}>
                <Image
                  alt="Parceiro"
                  src="/assets/png/microsoft-logo.png"
                  width={16}
                  height={16}
                />
              </div>
              <div className={styles.itemIcon}>
                <FiPlus color="#121212" size={20} />
              </div>
              <div className={styles.itemIcon}>
                <Image
                  alt="Teltec Data"
                  src="/assets/png/t-logo.png"
                  width={22}
                  height={15}
                />
              </div>
            </div>

            <h2 className={styles.titleStrategy}>
              {partnerItem?.bloco01Titulo}
            </h2>
          </div>

          <div className={styles.descriptionStrategy}>
            <div dangerouslySetInnerHTML={{ __html: htmlContent01 }} />
          </div>
        </ContentTag>
      </section>

      {partnerName === 'microsoft' && (
        <section className={styles.contentPartner}>
          <div className={styles.listPartners}>
            {t.raw('list').map((l, i) => (
              <div key={i} className={styles.itemPartner}>
                <img src={l.image} alt="Parceiro" />

                <span>{l.description}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <ContentTag>
          <div className={clsx(styles.content, styles.serviceContent)}>
            <Image
              alt="Nossos Serviços"
              src="/assets/svg/NossosServicos.svg"
              width={458}
              height={550}
              className={styles.imgService}
            />

            <div className={styles.serviceDescription}>
              <Tag>{t('tag')}</Tag>

              <h2>{partnerItem?.nossosServicosTitulo}</h2>

              <div dangerouslySetInnerHTML={{ __html: htmlContent02 }} />

              <ButtonTag
                label={t('button')}
                size={isMobile ? 'lg' : 'md'}
                variant="primary"
                icon={<FiArrowRight size={20} color="#fafafa" />}
                path="https://materiais.teltecdata.com.br/parceiros-microsoft"
              />
            </div>
          </div>
        </ContentTag>
      </section>

      <FormServiceTag formId={resultFormLocale} />
    </main>
  );
}

export default PartnerDetailComponent;
