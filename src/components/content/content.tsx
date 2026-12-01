import type { PropsWithChildren } from 'react';
import styles from './content.module.scss';

type ContentProps = PropsWithChildren<{ fluid?: boolean }>;

function ContentComponent({ children, fluid = false }: ContentProps) {
  return (
    <div
      className={fluid ? styles.fluid : styles.container}
    >
      {children}
    </div>
  );
}

export default ContentComponent;
