import styles from './icon-tech.module.scss';

function IconTech() {
  return (
    <div className={styles.contentIcons}>
      <img
        className={styles.techTop}
        src="/assets/animations/tech-top.png"
        alt="Tecnologia IA"
      />

      <img
        className={styles.techBottom}
        src="/assets/animations/tech-botom.png"
        alt="Tecnologia IA"
      />
    </div>
  );
}

export default IconTech;
