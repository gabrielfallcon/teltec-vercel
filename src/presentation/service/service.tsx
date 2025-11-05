'use client';

import { BannerStaticTag, ContentTag } from '@/components';
import styles from './service.module.scss';
import { CardServiceTag } from './components';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { useEffect } from 'react';
import { useServiceContext } from '@/context/ServiceContext';

interface ServiceProps {
  serviceList: ServiceItemFromAPI[] | [];
}

function ServiceComponent({ serviceList }: ServiceProps) {
  const { loadServices } = useServiceContext();

  useEffect(() => {
    loadServices(serviceList);
  }, []);
  return (
    <>
      <BannerStaticTag backgroundColor="#1947B8" title="Serviços" />

      <section className={styles.contentJob}>
        <ContentTag>
          <h2 className={styles.titleJob}>Como trabalhamos</h2>

          <div className={styles.descriptionJob}>
            <p>
              Combinamos tecnologia de ponta, visão estratégica e atuação
              próxima para entregar soluções em cloud, dados, segurança,
              inteligência artificial, automação, entre outras. Nossa abordagem
              é flexível, escalável e alinhada às necessidades reais de cada
              negócio
            </p>

            <p>
              Você pode explorar cada uma das nossas frentes de atuação e
              entender como ajudamos empresas a modernizar suas operações,
              acelerar a inovação e alcançar novos níveis de eficiência
            </p>
          </div>
        </ContentTag>
      </section>

      <section className={styles.serviceList}>
        <CardServiceTag
          description="Transforme sua gestão em nuvem com segurança, eficiência e redução de custos"
          image="/assets/svg/CMS.svg"
          imgLeftPosition
          title="Gestão de Custos na Nuvem"
          id="cms"
        />
        <CardServiceTag
          description="Migre com segurança para a nuvem com a Teltec Data"
          image="/assets/svg/PMS.svg"
          imgLeftPosition={false}
          title="Infraestrutura Cloud"
          id="pms"
        />
        <CardServiceTag
          description="Proteja seus dados com inteligência e arquitetura Zero Trust"
          image="/assets/svg/PMS.svg"
          imgLeftPosition
          title="Segurança e Governança"
          id="seguranca-e-governanca"
        />
        <CardServiceTag
          description="Decisões inteligentes com dados e inteligência artificial"
          image="/assets/svg/PMS.svg"
          imgLeftPosition={false}
          title="Dados e IA"
          id="dados-e-ia"
        />
        <CardServiceTag
          description="Produtividade, colaboração e experiência digital com Microsoft 365"
          image="/assets/svg/PMS.svg"
          imgLeftPosition
          title="Ambiente de Trabalho Moderno"
          id="ambiente-de-trabalho-moderno"
        />
        <CardServiceTag
          description="Agilidade e escalabilidade com desenvolvimento moderno no Azure"
          image="/assets/svg/PMS.svg"
          imgLeftPosition={false}
          title="Inovação de Aplicações"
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
