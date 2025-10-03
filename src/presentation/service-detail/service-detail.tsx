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

interface IServiceProps {
  serviceList: ServiceItemFromAPI[];
  id: TypeService;
}

type TypeModalContent = 'consulting' | 'goToMarket' | 'suport';

const ContentModalConsulting = () => {
  return (
    <div className={styles.contentModal}>
      <h2>Consultoria Técnica</h2>
      <span>
        Conte com um time acessível, prestativo e altamente qualificado. Nossa
        atuação técnica inclui:
      </span>

      <div className={styles.itemContent}>
        <p>
          <strong>ATSC | Advisor</strong>
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Plano de migração e revisão de arquitetura</strong>
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Assessments de segurança, custos e adoção</strong>
        </p>
      </div>
      <br />
      <span>
        E você ainda tem acesso direto aos nossos especialistas, com sessões
        personalizadas:
      </span>

      <div className={styles.itemContent}>
        <p>
          <strong>Teltec Day:</strong> sessões técnicas para planejamento e
          evolução
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Ask The Expert:</strong> atividades hands-on de pós-vendas e
          suporte técnico
        </p>
      </div>
    </div>
  );
};

const ContentModalGoToMarket = () => {
  return (
    <div className={styles.contentModal}>
      <h2>Go to Market</h2>
      <span>
        Seu crescimento também passa pela visibilidade. Por isso, apoiamos você
        com:
      </span>

      <div className={styles.itemContent}>
        <p>
          <strong>
            Divulgação de cases de sucesso nos canais da Microsoft, Teltec Data
            e imprensa
          </strong>
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Publicações no blog e redes sociais Teltec Data</strong>
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Envios à base de clientes e leads estratégicos</strong>
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Apoio para entrada no Marketplace Microsoft</strong>
        </p>
      </div>
    </div>
  );
};

const ContentModalSuport = () => {
  return (
    <div className={styles.contentModal}>
      <h2>Suporte Especializado</h2>
      <span>Nosso suporte vai além do atendimento padrão. Aqui você tem:</span>

      <div className={styles.itemContent}>
        <p>
          <strong>Mais agilidade e menos tempo de espera</strong>
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Resolução rápida com contato direto com especialistas</strong>
        </p>
      </div>
      <div className={styles.itemContent}>
        <p>
          <strong>Integração com a Microsoft para casos críticos</strong>
        </p>
      </div>
    </div>
  );
};

function ServiceDetailComponente({ serviceList, id }: IServiceProps) {
  const [modal, setModalOpen] = useState<null | TypeModalContent>(null);
  const { loadServices, getServiceByType } = useServiceContext();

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

            <p>
              Para participar, é preciso ser uma empresa digital e realizar o
              consumo de Microsoft Azure por meio da Teltec Data.
            </p>
          </section>

          <section className={styles.contentPilar}>
            <h2>
              Três pilares para <strong>resultados reais</strong>
            </h2>
            <span>
              Para entregar valor, o ISV Program é estruturado em três pilares
              principais
            </span>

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

                <h3>Consultoria Técnica</h3>

                <p>
                  Conte com um time acessível, prestativo e{' '}
                  <strong>altamente qualificado.</strong> Confira o que nossa
                  atuação técnica inclui.
                </p>

                <ButtonTag label="Mais Detalhes" size="sm" variant="inverse" />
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

                <h3>Go to Market</h3>

                <p>
                  Sua marca ganha <strong>alcance</strong>,{' '}
                  <strong>credibilidade</strong> e{' '}
                  <strong>posicionamento</strong>. Saiba mais como podemos
                  ajudar você.
                </p>

                <ButtonTag label="Mais Detalhes" size="sm" variant="inverse" />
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

                <h3>Suporte Especializado</h3>

                <p>
                  Você usa o Microsoft Azure com mais eficiência,
                  previsibilidade e resultado. Confira os benefícios.
                </p>

                <ButtonTag label="Mais Detalhes" size="sm" variant="inverse" />
              </div>
            </div>
          </section>
        </ContentTag>
      )}

      <section className={styles.contentCTA}>
        <h2>Aprimore seu ecossistema digital</h2>
        <ButtonTag
          label="Falar com especialista"
          size="md"
          variant="inverse"
          path="hhttps://wa.me/554891853696"
        />

        <Image
          alt="animation"
          src="/assets/png/branding-gray-form.png"
          width={626}
          height={438}
          className={styles.imgBrandingForm}
        />
      </section>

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

      <FormServiceTag />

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

export default ServiceDetailComponente;
