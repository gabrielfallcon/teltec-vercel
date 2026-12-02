import styles from './home.module.scss';
import { NewsletterTag } from '@/components';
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
import { ServiceOrbitTag } from './components/serviceOrbit';
import HomeMotionTag from './home-motion';
import ExperienceCanvasTag from './experience-canvas';

interface HomeProps {
  clientList: ClientProps[];
  banners: BannerFromAPI[];
  listPosts: Post[];
}

function HomeComponent({ clientList, listPosts }: HomeProps) {

  return (
    <div className={styles.home}>
      <PrefetchRouteTag />
      <HomeMotionTag />
      <ExperienceCanvasTag />

      <section id="home" className={styles.sessionBanner}>
        <ServiceOrbitTag />
      </section>
      <SessionServiceTag />
      <SessionWhoWeAreTag />
      <SessionClientsTag clientList={clientList} />
      <SessionBlogTag listPosts={listPosts} />
      <NewsletterTag fluid />
    </div>
  );
}

export default React.memo(HomeComponent);
