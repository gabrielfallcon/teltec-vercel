'use client';
import styles from './card.module.scss';
import { useState } from 'react';
import Image from 'next/image';
import { ButtonTag } from '../button';

interface ICardProps {
  id: string;
  logo: string;
  title: string;
  description: string;
  backgroundColor?: string;
  hoverCardColor?: string;
  hoverTextColor?: string;
  button?: { label: string; path: string };
}

function CardComponent({
  id,
  title,
  logo,
  description,
  backgroundColor = '',
  hoverCardColor = '',
  hoverTextColor = '',
  button,
}: ICardProps) {
  const [hover, setHover] = useState(false);

  return (
    <div
      key={id}
      className={styles.itemCard}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        backgroundColor: hover ? hoverCardColor : backgroundColor,
        color: hover ? hoverTextColor : 'inherit',
      }}
    >
      <div className={styles.circleCardLogo}>
        <Image alt="icon" src={logo} width={20} height={20} />
      </div>

      <div className={styles.contentTextCard}>
        <span style={{ color: hover ? hoverTextColor : undefined }}>
          {title}
        </span>
        <p style={{ color: hover ? hoverTextColor : undefined }}>
          {description}
        </p>
      </div>

      {button && (
        <ButtonTag
          label={button.label}
          size="md"
          variant="primary"
          path={button.path}
        />
      )}
    </div>
  );
}

export default CardComponent;
