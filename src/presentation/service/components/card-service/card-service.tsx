'use client';
import { ButtonTag } from '@/components';
import Image from 'next/image';
import styles from './card-service.module.scss';
import { useBreakpoint } from '@/hooks/useBreakpoint';

interface CardServiceProps {
  image: string;
  title?: string;
  description: string;
  id?: string;
}

function CardServiceComponent({ ...props }: CardServiceProps) {
  const { isMobile } = useBreakpoint();

  return (
    <div className={styles.contentCardService}>
      <div className={styles.itemService}>
        <Image
          alt="Serviço prestado"
          src={props.image}
          height={550}
          width={400}
        />
        <div className={styles.descriptionCardService}>
          {props.title && <h2>{props.title}</h2>}

          <p>{props.description}</p>

          {props.id && (
            <ButtonTag
              label="Conhecer solução"
              size={isMobile ? 'lg' : 'md'}
              variant="primary"
              path={`/service/${props.id}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default CardServiceComponent;
