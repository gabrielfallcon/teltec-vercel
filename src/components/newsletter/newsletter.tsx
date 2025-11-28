'use client';
import Image from 'next/image';
import { ContentTag } from '../content';
import { Tag } from '../tag';
import styles from './newsletter.module.scss';
import { RDStationFormTag } from '../rdStationForm';

function NewsletterComponent() {
  return (
    <div id="contato" className={styles.newsletterWrapper}>
      <ContentTag>
        <div className={styles.contentNewsletter}>
          <div className={styles.descriptionNewsletter}>
            <Tag>Fale conosco</Tag>
            <h2>
              Assine nossa <strong>newsletter</strong>, e receba insights,
              conteúdos e tendências!
            </h2>
          </div>

          <RDStationFormTag formId="newsletter-340609437581d7b505af" />
        </div>
      </ContentTag>

      <Image
        alt="animation"
        src="/assets/png/branding-gray-form.png"
        width={626}
        height={438}
        className={styles.imgBrandingForm}
      />
    </div>
  );
}

export default NewsletterComponent;
