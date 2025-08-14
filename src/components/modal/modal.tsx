import { PropsWithChildren } from 'react';
import { ButtonTag } from '../button';
import { FiX } from 'react-icons/fi';
import styles from './modal.module.scss';

interface ModalProps extends PropsWithChildren {
  onClose: () => void;
}

function ModalComponent({ onClose, children }: ModalProps) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.closeDesk}>
          <FiX size={18} color="#121212" onClick={onClose} />
        </div>

        <div className={styles.content}>{children}</div>

        <div className={styles.contentButton}>
          <ButtonTag
            label="Fechar"
            size="lg"
            variant="secondary"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
}

export default ModalComponent;
