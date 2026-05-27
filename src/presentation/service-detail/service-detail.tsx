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
import { useEffect, useState } from 'react';
import { useServiceContext } from '@/context/ServiceContext';
import { ServiceItemFromAPI, TypeService } from '@/interfaces/service';
import { richTextToHTML } from '@/utils/format';
import { RD_FORMS } from './constants/rdForms';
import { usePathname } from 'next/navigation';
import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { GoToMktIcon } from '@/components/icon/GoToMktIcon';
import { HandsIcon } from '@/components/icon/Hands';
import { EngineerIcon } from '@/components/icon/Engineer';
import { Table } from '@/components/table/table';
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
  const t = useTranslations('ServiceDetail.isv.goToMarket');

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

const ContentModalSuport = () => {
  const t = useTranslations('ServiceDetail.isv.support');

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
  const [typeService, setTypeService] = useState<TypeService>(id);
  const { loadServices, getServiceByType } = useServiceContext();
  const t = useTranslations('ServiceDetail');
  const cms = t.raw('table.cms');
  const pms = t.raw('table.pms');
  const locale = useLocale();

  const pathname = usePathname();
  const slug = pathname.split('/').pop() || ''; // pega o último segmento da URL

  const formId = RD_FORMS[slug]?.[locale];

  useEffect(() => {
    loadServices(serviceList);
    setTypeService(id);
  }, []);

  const serviceItem = getServiceByType(typeService);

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
            <h2>{t('isv.title')}</h2>
            <span>{t('isv.subtitle')}</span>

            <div className={styles.listPilar}>
              <div
                className={styles.itemPilar}
                onClick={() => setModalOpen('consulting')}
              >
                <div className={styles.iconPilar}>
                  <HandsIcon />
                </div>

                <h3>{t('isv.consulting.titleConsulting')}</h3>

                <p>{t('isv.consulting.cardDescription')}</p>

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
                  <GoToMktIcon />
                </div>

                <h3>{t('isv.goToMarket.titleGo')}</h3>

                <p>{t('isv.goToMarket.cardDescription')}</p>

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
                  <EngineerIcon />
                </div>

                <h3>{t('isv.support.titleSuport')}</h3>

                <p>{t('isv.support.cardDescription')}</p>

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

      {typeService === 'infraestrutura-cloud '.split(' ')[0] && (
        <div className={styles.containerTable}>
          <h2>
            {cms.title} <span>{cms.titleSpan}</span>
          </h2>
          <div className={styles.contentTable}>
            <Table
              title={cms.serviceTable.title}
              data={cms.serviceTable.data}
            />
            <Table
              title={cms.productTable.title}
              data={cms.productTable.data}
            />
          </div>
        </div>
      )}

      {typeService === 'ambiente-de-trabalho-moderno' && (
        <div className={styles.containerTable}>
          <h2>
            {pms.title} <span>{pms.titleSpan}</span>
          </h2>
          <div className={styles.contentTable}>
            <Table
              title={pms.serviceTable.title}
              data={pms.serviceTable.data}
            />
            <Table
              title={pms.productTable.title}
              data={pms.productTable.data}
            />
          </div>
        </div>
      )}

      <FormServiceTag formId={formId} />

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
