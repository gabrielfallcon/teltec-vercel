'use client';

import styles from './icon-files.module.scss';

function IconFiles() {
  return (
    <div className={styles.contentIcons}>
      <img
        className={styles.fileLeft}
        src="/assets/animations/file-left.png"
        alt="Arquivo"
      />

      <img
        className={styles.fileCenter}
        src="/assets/animations/file-center.png"
        alt="Arquivo"
      />

      <img
        className={styles.cursor}
        src="/assets/animations/cursor.png"
        alt="Seta"
      />

      <img
        className={styles.fileRight}
        src="/assets/animations/file-right.png"
        alt="Arquivo"
      />
    </div>
  );
}

export default IconFiles;
