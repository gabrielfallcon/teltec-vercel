import { BannerStaticTag, ButtonTag, CardTag, ContentTag } from '@/components';
import styles from './service-detail.module.scss';
import Image from 'next/image';
import { ServiceDetails } from '@/app/service/serviceData';

interface IServiceProps {
  serviceList: ServiceDetails;
}

function ServiceDetailComponente({ serviceList }: IServiceProps) {
  return (
    <main>
      <BannerStaticTag
        backgroundColor={serviceList.backgroundColor}
        title={serviceList.title}
      />
      <section className={styles.contentServiceInternal}>
        <ContentTag>
          <h2 className={styles.titleServiceInternal}>
            {serviceList.subtitle}
          </h2>

          <div className={styles.descriptionServiceInternal}>
            <p>{serviceList.description1}</p>

            <p>{serviceList.description2}</p>
          </div>
        </ContentTag>
      </section>

      {serviceList.id === 'isv' && (
        <ContentTag>
          <section className={styles.contentVideo}>
            <iframe
              width="700"
              height="400"
              src="https://www.youtube.com/embed/cA1QKL-vdoQ?si=7WBKaiNdHuhxcczs"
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
              <div className={styles.itemPilar}>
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

              <div className={styles.itemPilar}>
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

              <div className={styles.itemPilar}>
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
          path="https://web.whatsapp.com/send?phone=+554891853696"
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
        <h2>{serviceList.benefitsTitle}</h2>
      </section>

      <section className={styles.contentBenefitList}>
        <ContentTag>
          <div className={styles.contentWrapCards}>
            {serviceList.benefits.map((benefit, index) => (
              <CardTag
                key={index}
                title={benefit.title}
                description={benefit.description}
                id={`${serviceList.id}-${index}`}
                logo={benefit.icon}
                hoverCardColor={serviceList.hoverCardColor}
                hoverTextColor={serviceList.hoverTextColor}
              />
            ))}
          </div>
        </ContentTag>
      </section>
    </main>
  );
}

export default ServiceDetailComponente;
