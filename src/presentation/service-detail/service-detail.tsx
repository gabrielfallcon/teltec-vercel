'use client';

import {
  BannerStaticTag,
  ButtonTag,
  CardTag,
  ContentTag,
  FormServiceTag,
  ModalTag,
} from '@/components';
import styles from './service-detail.module.scss';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useServiceContext } from '@/context/ServiceContext';
import { ServiceItemFromAPI, TypeService } from '@/interfaces/service';
import { richTextToHTML } from '@/utils/format';
import { RD_FORMS } from './constants/rdForms';
import { usePathname } from 'next/navigation';
import React from 'react';
import { useTranslations } from 'next-intl';

interface IServiceProps {
  serviceList: ServiceItemFromAPI[];
  id: TypeService;
}

type TypeModalContent = 'consulting' | 'goToMarket' | 'suport';

const ContentModalConsulting = () => {
  const t = useTranslations('ServiceDetail');

  return (
    <div className={styles.contentModal}>
      <h2>{t('isv.consulting.modal.title')}</h2>
      <span>{t('isv.consulting.modal.intro')}</span>

      {t
        .raw('isv.consulting.modal.items')
        .map((item: string, index: number) => (
          <div key={index} className={styles.itemContent}>
            <p>
              <strong>{item}</strong>
            </p>
          </div>
        ))}

      <br />
      <span>{t('isv.consulting.modal.extraIntro')}</span>

      {t
        .raw('isv.consulting.modal.extraItems')
        .map((item: string, index: number) => (
          <div key={index} className={styles.itemContent}>
            <p>{item}</p>
          </div>
        ))}
    </div>
  );
};

const ContentModalGoToMarket = () => {
  const t = useTranslations('ServiceDetail.goToMarket');

  return (
    <div className={styles.contentModal}>
      <h2>{t('moda.title')}</h2>
      <span>{t('moda.intro')}</span>

      {t.raw('modal.items').map((item: string, index: number) => (
        <div key={index} className={styles.itemContent}>
          <p>
            <strong>{item}</strong>
          </p>
        </div>
      ))}
    </div>
  );
};

const ContentModalSuport = () => {
  const t = useTranslations('ServiceDetail.support');

  return (
    <div className={styles.contentModal}>
      <h2>{t('modal.title')}</h2>
      <span>{t('modal.intro')}</span>

      {t.raw('modal.items').map((item: string, index: number) => (
        <div key={index} className={styles.itemContent}>
          <p>
            <strong>{item}</strong>
          </p>
        </div>
      ))}
    </div>
  );
};

function ServiceDetailComponente({ serviceList, id }: IServiceProps) {
  const [modal, setModalOpen] = useState<null | TypeModalContent>(null);
  const { loadServices, getServiceByType } = useServiceContext();
  const t = useTranslations('ServiceDetail');

  const pathname = usePathname();
  const slug = pathname.split('/').pop() || ''; // pega o último segmento da URL

  const formId = RD_FORMS[slug];

  useEffect(() => {
    loadServices(serviceList);
  }, []);

  const serviceItem = getServiceByType(id);

  const htmlContent = richTextToHTML(serviceItem?.bloco01Descricao ?? '');
  return (
    <main>
      <BannerStaticTag
        backgroundColor={serviceItem?.corDeFundo || ''}
        title={serviceItem?.titulo || ''}
      />
      <section className={styles.contentServiceInternal}>
        <ContentTag>
          <h2 className={styles.titleServiceInternal}>
            {serviceItem?.bloco01Titulo}
          </h2>

          <div className={styles.descriptionServiceInternal}>
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
          </div>
        </ContentTag>
      </section>

      {serviceItem?.tipoDeServico === 'isv' && (
        <ContentTag>
          <section className={styles.contentVideo}>
            <iframe
              width="700"
              height="400"
              src={serviceItem?.embedYoutube}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>

            <p>{t('video.requirement')}</p>
          </section>

          <section className={styles.contentPilar}>
            <h2 dangerouslySetInnerHTML={{ __html: t('isv.title') }} />
            <span>{t('isv.subtitle')}</span>

            <div className={styles.listPilar}>
              <div
                className={styles.itemPilar}
                onClick={() => setModalOpen('consulting')}
              >
                <div className={styles.iconPilar}>
                  <Image
                    alt="icon"
                    src="/assets/icon/isv-pilar01.png"
                    width={22}
                    height={19}
                  />
                </div>

                <h3>{t('isv.consulting.title')}</h3>

                <p
                  dangerouslySetInnerHTML={{
                    __html: t('isv.consulting.cardDescription'),
                  }}
                />

                <ButtonTag
                  label={t('isv.button')}
                  size="sm"
                  variant="inverse"
                />
              </div>

              <div
                className={styles.itemPilar}
                onClick={() => setModalOpen('goToMarket')}
              >
                <div className={styles.iconPilar}>
                  <Image
                    alt="icon"
                    src="/assets/icon/isv-pilar02.png"
                    width={18}
                    height={19}
                  />
                </div>

                <h3>{t('isv.goToMarket.title')}</h3>

                <p
                  dangerouslySetInnerHTML={{
                    __html: t('isv.goToMarket.cardDescription'),
                  }}
                />

                <ButtonTag
                  label={t('isv.button')}
                  size="sm"
                  variant="inverse"
                />
              </div>

              <div
                className={styles.itemPilar}
                onClick={() => setModalOpen('suport')}
              >
                <div className={styles.iconPilar}>
                  <Image
                    alt="icon"
                    src="/assets/icon/isv-pilar03.png"
                    width={21}
                    height={18}
                  />
                </div>

                <h3>{t('isv.suport.title')}</h3>

                <p>{t('isv.suport.cardDescription')}</p>

                <ButtonTag
                  label={t('isv.button')}
                  size="sm"
                  variant="inverse"
                />
              </div>
            </div>
          </section>
        </ContentTag>
      )}

      <section className={styles.contentApresentation}>
        <h2>{serviceItem?.listaDeServicoTitulo}</h2>
      </section>

      <section className={styles.contentBenefitList}>
        <ContentTag>
          <div className={styles.contentWrapCards}>
            {serviceItem?.listaDeServicos?.map((benefit, index) => (
              <CardTag
                key={index}
                title={benefit.title}
                description={benefit.subtitle}
                id={`${serviceItem.tipoDeServico}-${index}`}
                logo={benefit?.icon}
                hoverCardColor={serviceItem.corDeEfeito}
                hoverTextColor={serviceItem.corEfeitoDoTexto}
              />
            ))}
          </div>
        </ContentTag>
      </section>

      <FormServiceTag formId={formId} />
      {/* <RDStationForm /> */}

      {modal && (
        <ModalTag onClose={() => setModalOpen(null)}>
          {modal === 'consulting' ? (
            <ContentModalConsulting />
          ) : modal === 'goToMarket' ? (
            <ContentModalGoToMarket />
          ) : modal === 'suport' ? (
            <ContentModalSuport />
          ) : null}
        </ModalTag>
      )}
    </main>
  );
}

export default React.memo(ServiceDetailComponente);
