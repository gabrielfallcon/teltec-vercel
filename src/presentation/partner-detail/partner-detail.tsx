'use client';
// import { Partner } from '@/app/partner/partnerData';
import { ButtonTag, ContentTag, Tag } from '@/components';
import BannerStaticComponent from '@/components/banner-static/banner-static';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import clsx from 'clsx';
import Image from 'next/image';
import { FiArrowRight, FiPlus } from 'react-icons/fi';
import styles from './partner-detail.module.scss';
import { PartnerItemFromAPI } from '@/interfaces/partner';
import { getPartnerByType } from '@/utils/mappers';
import { richTextToHTML } from '@/utils/format';
import { CardServiceTag } from '../service/components';

interface IPartnerDetailProps {
  partners: PartnerItemFromAPI[];
  partnerName: string;
}

function PartnerDetailComponent({
  partnerName,
  partners,
}: IPartnerDetailProps) {
  const { isMobile } = useBreakpoint();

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

      <section className={styles.contentCopy}>
        <h2>
          Conheça seu cliente e <strong>potencialize</strong> sua operação
        </h2>

        <ButtonTag
          label="Falar com especialista"
          size="md"
          variant="primary"
          path="https://wa.me/554891853696"
        />
      </section>

      {partnerName === 'microsoft' && (
        <section className={styles.contentPartner}>
          <div className={styles.listPartners}>
            <CardServiceTag
              description="Reconhecimento máximo da Microsoft para provedores gerenciados de serviços em Azure. Garante excelência em migração, gestão e otimização de ambientes multicloud."
              image="/assets/png/microsoft-azure.png"
            />
            <CardServiceTag
              description="Certifica nossa capacidade de entregar soluções robustas de infraestrutura em nuvem, com foco em escalabilidade, segurança e performance."
              image="/assets/jpg/infra.png"
            />
            <CardServiceTag
              description="Valida nossa expertise em projetos de dados, analytics e inteligência artificial com tecnologias Microsoft."
              image="/assets/jpg/dados-ia.png"
            />
            <CardServiceTag
              description="Reconhece nossa atuação em segurança da informação com arquitetura Zero Trust, SOC gerenciado e ferramentas como Defender, Sentinel e Purview."
              image="/assets/jpg/seguranca.png"
            />
            <CardServiceTag
              description="Certifica nossa competência em soluções de produtividade e colaboração com Microsoft 365, Teams, SharePoint e Viva."
              image="/assets/jpg/modern.png"
            />
            <CardServiceTag
              description="Comprova nossa capacidade de desenvolver aplicações modernas e inovadoras em ambientes Azure, com foco em agilidade e escalabilidade."
              image="/assets/jpg/modern-copilot.png"
            />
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
              <Tag>O que oferecemos</Tag>

              <h2>{partnerItem?.nossosServicosTitulo}</h2>

              <div dangerouslySetInnerHTML={{ __html: htmlContent02 }} />

              <ButtonTag
                label="Conhecer serviços"
                size={isMobile ? 'lg' : 'md'}
                variant="primary"
                icon={<FiArrowRight size={20} color="#fafafa" />}
              />
            </div>
          </div>
        </ContentTag>
      </section>
    </main>
  );
}

export default PartnerDetailComponent;
