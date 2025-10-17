import styles from './home.module.scss';
import { BannerTag, HeaderTag, NewsletterTag } from '@/components';
import {
  ButtonWhatsappTag,
  SessionBlogTag,
  SessionClientsTag,
  SessionServiceTag,
  SessionWhoWeAreTag,
} from './components';
import { PrefetchRouteTag } from '@/components/prefetch-route';
import { BannerFromAPI, HomeItemFromAPI } from '@/interfaces/home';
import { BannerData } from '@/components/banner/banner';

interface HomeProps {
  homeList: HomeItemFromAPI;
  banners: BannerFromAPI[];
}

function HomeComponent({ homeList, banners }: HomeProps) {
  return (
    <div className={styles.home}>
      <PrefetchRouteTag />
      <HeaderTag />
      <section id="home" className={styles.sessionBanner}>
        <BannerTag banners={banners} />
      </section>

      <SessionWhoWeAreTag
        description={homeList.quemSomosDescricao}
        title={homeList?.quemSomosTitulo}
      />
      <SessionClientsTag clientList={homeList.clientes} />
      <SessionServiceTag
        description={homeList.nossosServicosDescricao}
        title={homeList?.nossosServicosTitulo}
      />
      <SessionBlogTag />
      <NewsletterTag />

      <ButtonWhatsappTag />
    </div>
  );
}

export default HomeComponent;
