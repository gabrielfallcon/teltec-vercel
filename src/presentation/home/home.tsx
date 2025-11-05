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
import React from 'react';

interface HomeProps {
  homeList: HomeItemFromAPI;
  banners: BannerFromAPI[];
}

function HomeComponent({ homeList, banners }: HomeProps) {
  console.log(banners);
  return (
    <div className={styles.home}>
      <PrefetchRouteTag />
      <HeaderTag />
      <section id="home" className={styles.sessionBanner}>
        <BannerTag />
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

export default React.memo(HomeComponent);
