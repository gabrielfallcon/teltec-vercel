import styles from './home.module.scss';
import { BannerTag, NewsletterTag } from '@/components';
import {
  SessionBlogTag,
  SessionClientsTag,
  SessionServiceTag,
  SessionWhoWeAreTag,
} from './components';
import { PrefetchRouteTag } from '@/components/prefetch-route';
import { BannerFromAPI, ClientProps } from '@/interfaces/home';
import React from 'react';
import { Post } from '@/interfaces/post';

interface HomeProps {
  clientList: ClientProps[];
  banners: BannerFromAPI[];
  listPosts: Post[];
}

function HomeComponent({ banners, clientList, listPosts }: HomeProps) {
  console.log(banners, clientList, listPosts);

  return (
    <div className={styles.home}>
      <PrefetchRouteTag />

      <section id="home" className={styles.sessionBanner}>
        <BannerTag banners={banners} />
      </section>
      <SessionServiceTag />
      <SessionWhoWeAreTag />
      <SessionClientsTag clientList={clientList} />
      <SessionBlogTag listPosts={listPosts} />
      <NewsletterTag />
    </div>
  );
}

export default React.memo(HomeComponent);
