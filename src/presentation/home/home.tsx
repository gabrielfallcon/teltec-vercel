import styles from './home.module.scss';
import { BannerTag, HeaderTag, NewsletterTag } from '@/components';
import {
  SessionBlogTag,
  SessionClientsTag,
  SessionServiceTag,
  SessionWhoWeAreTag,
} from './components';
import { PrefetchRouteTag } from '@/components/prefetch-route';
import { BannerFromAPI, ClientProps } from '@/interfaces/home';
import React from 'react';

interface HomeProps {
  clientList: ClientProps[];
  banners: BannerFromAPI[];
}

function HomeComponent({ banners, clientList }: HomeProps) {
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

      <SessionClientsTag clientList={clientList} />

      <SessionBlogTag />
      <NewsletterTag />
    </div>
  );
}

export default React.memo(HomeComponent);
