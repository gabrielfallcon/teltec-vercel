import styles from './home.module.scss';
import { BannerTag, HeaderTag, NewsletterTag } from '@/components';
import {
  ButtonWhatsappTag,
  SessionBlogTag,
  SessionServiceTag,
  SessionWhoWeAreTag,
} from './components';
import { PrefetchRouteTag } from '@/components/prefetch-route';
import { BannerFromAPI } from '@/interfaces/home';
import React from 'react';

interface HomeProps {
  // homeList: HomeItemFromAPI;
  banners: BannerFromAPI[];
}

function HomeComponent({ banners }: HomeProps) {
  console.log(banners);
  return (
    <div className={styles.home}>
      <PrefetchRouteTag />
      <HeaderTag />
      <section id="home" className={styles.sessionBanner}>
        <BannerTag />
      </section>

      <SessionServiceTag />

      <SessionWhoWeAreTag />

      {/* <SessionClientsTag clientList={homeList.clientes} /> */}

      <SessionBlogTag />
      <NewsletterTag />

      <ButtonWhatsappTag />
    </div>
  );
}

export default React.memo(HomeComponent);
