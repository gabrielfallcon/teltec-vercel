import { FaWhatsapp } from 'react-icons/fa';
import styles from './buttonWhatsapp.module.scss';
import Link from 'next/link';

function ButtonWhatsappComponent() {
  return (
    <Link
      href="https://web.whatsapp.com/send?phone=+55%2048%209114-8365"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.circleWhats}
    >
      <FaWhatsapp size={30} color="#ffffff" />
    </Link>
  );
}

export default ButtonWhatsappComponent;
