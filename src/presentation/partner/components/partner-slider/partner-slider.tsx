'use client';

import { useState, useEffect } from 'react';
import styles from './partner-slider.module.scss';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from '@/i18n/navigation';

export type Partner = {
  id: string;
  name: string;
  logo: string; // URL
  link: string;
};

interface PartnersSliderProps {
  partners: Partner[];
}

function PartnerSliderComponent({ partners }: PartnersSliderProps) {
  const [shuffledPartners, setShuffledPartners] = useState<Partner[]>([]);

  useEffect(() => {
    const shuffled = [...partners].sort(() => Math.random() - 0.5);
    setShuffledPartners([...shuffled, ...shuffled, ...shuffled, ...shuffled]);
  }, [partners]);
  return (
    <div className={styles.sliderWrapper}>
      <motion.div
        className={styles.sliderTrack}
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          ease: 'linear',
          duration: 200,
          repeat: Infinity,
        }}
      >
        {shuffledPartners.map((partner, i) => (
          <Link
            key={i}
            href={partner.link}
            rel="noopener noreferrer"
            className={styles.partnerCard}
          >
            <div className={styles.circlePartnerLogo}>
              <Image
                src={partner.logo}
                alt={partner.name}
                width={25}
                height={25}
              />
            </div>

            <div className={styles.contentTextPartner}>
              <span>{partner.name}</span>
              <FiArrowUpRight size={16} />
            </div>
          </Link>
        ))}
      </motion.div>
      <motion.div
        className={styles.sliderTrack}
        animate={{ x: ['-50%', '0'] }}
        transition={{
          ease: 'linear',
          duration: 200,
          repeat: Infinity,
        }}
      >
        {shuffledPartners.map((partner, i) => (
          <Link
            key={i}
            href={partner.link}
            rel="noopener noreferrer"
            className={styles.partnerCard}
          >
            <div className={styles.circlePartnerLogo}>
              <Image
                src={partner.logo}
                alt={partner.name}
                width={25}
                height={25}
              />
            </div>

            <div className={styles.contentTextPartner}>
              <span>{partner.name}</span>
              <FiArrowUpRight size={16} />
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}

export default PartnerSliderComponent;
