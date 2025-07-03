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

function HomeComponent() {
  return (
    <div className={styles.home}>
      <PrefetchRouteTag />
      <HeaderTag />
      <section id="home" className={styles.sessionBanner}>
        <BannerTag />
      </section>

      <SessionWhoWeAreTag />
      <SessionClientsTag />
      <SessionServiceTag />
      <SessionBlogTag />
      <NewsletterTag />

      <ButtonWhatsappTag />
    </div>
  );
}

export default HomeComponent;
