'use client';

import Image from 'next/image';
import styles from './sessionWhoWeAre.module.scss';
import { Tag } from '@/components';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { RichTextBlock } from '@/interfaces/post';
import { richTextToHTML } from '@/utils/format';

interface WhoWeAreProps {
  title: string;
  description: RichTextBlock[];
}

function SessionWhoWeAreComponent({ description, title }: WhoWeAreProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  const imageVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: { x: [-100, 15, 0], opacity: 1 },
  };

  const textVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: [100, -20, 0], opacity: 1 },
  };

  const htmlContent = richTextToHTML(description ?? '');

  return (
    <section ref={ref} id="sobre" className={styles.sessionWhoWeAre}>
      <motion.div
        className={styles.imageContainer}
        variants={imageVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <Image
          alt="Quem somos"
          src="/assets/jpg/QuemSomos.jpg"
          width={671}
          height={100}
          className={styles.imgWhoWeAre}
        />
      </motion.div>

      <motion.div
        className={styles.textContainer}
        variants={textVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <div className={styles.sessionWhoWeAre__content}>
          <Tag>Quem somos</Tag>
          <h2>{title}</h2>

          <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
        </div>
      </motion.div>
    </section>
  );
}

export default SessionWhoWeAreComponent;
