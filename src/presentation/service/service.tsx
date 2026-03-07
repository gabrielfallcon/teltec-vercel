'use client';

import { BannerStaticTag, ContentTag } from '@/components';
import styles from './service.module.scss';
import { CardServiceTag } from './components';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { useEffect } from 'react';
import { useServiceContext } from '@/context/ServiceContext';
import { useTranslations } from 'next-intl';

interface ServiceProps {
  serviceList: ServiceItemFromAPI[] | [];
}

function ServiceComponent({ serviceList }: ServiceProps) {
  const { loadServices } = useServiceContext();
  const t = useTranslations('Services');

  useEffect(() => {
    loadServices(serviceList);
  }, []);
  return (
    <>
      <BannerStaticTag backgroundColor="#1947B8" title="Serviços" />

      <section className={styles.contentJob}>
        <ContentTag>
          <h2 className={styles.titleJob}>{t('header.title')}</h2>

          <div className={styles.descriptionJob}>
            <p>{t('header.description.p1')}</p>

            <p>{t('header.description.p2')}</p>
          </div>
        </ContentTag>
      </section>

      <section className={styles.serviceList}>
        <CardServiceTag
          description={t('list.costManagement.description')}
          image="/assets/png/gestao-custo-nuvem.png"
          title={t('list.costManagement.title')}
          id="gestao-de-custos-na-nuvem"
        />
        <CardServiceTag
          description={t('list.infraCloud.description')}
          image="/assets/png/infra-cloud.png"
          title={t('list.infraCloud.title')}
          id="infraestrutura-cloud "
        />
        <CardServiceTag
          description={t('list.securityGovernance.description')}
          image="/assets/png/seguranca-gorvenanca.png"
          title={t('list.securityGovernance.title')}
          id="seguranca-e-governanca"
        />
        <CardServiceTag
          description={t('list.dataAI.description')}
          image="/assets/png/dados-ia.png"
          title={t('list.dataAI.title')}
          id="dados-e-ia"
        />
        <CardServiceTag
          description={t('list.modernWork.description')}
          image="/assets/png/trabalho-moderno.png"
          title={t('list.modernWork.title')}
          id="ambiente-de-trabalho-moderno"
        />
        <CardServiceTag
          description={t('list.innovation.description')}
          image="/assets/png/inovacao.png"
          title={t('list.innovation.title')}
          id="inovacao-de-aplicacoes"
        />
        {/* <CardServiceTag
          description="Transforme sua gestão em nuvem com segurança, eficiência e redução de custos"
          image="/assets/svg/ISV.svg"
          imgLeftPosition
          title="ISV Program da Teltec"
          id="isv"
        /> */}
      </section>
    </>
  );
}

export default ServiceComponent;
