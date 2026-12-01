'use client';

import { useState } from 'react';
import styles from './translate-box.module.scss';
import { FiCheck, FiChevronDown, FiGlobe } from 'react-icons/fi';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

type Language = {
  code: string;
  label: string;
};

const languages: Language[] = [
  { code: 'pt', label: 'Pt-Br Português' },
  { code: 'en', label: 'En-US English' },
  { code: 'es', label: 'Es-ES Español' },
];

const TranslateBoxComponent = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const selected = languages.find(l => l.code === locale)!;
  const options = languages.filter(l => l.code !== locale);

  function changeLanguage(code: string) {
    router.replace(pathname, { locale: code });
    setOpen(false);
  }
  return (
    <div className={styles.translateBox}>
      <button
        className={styles.translateSelected}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Selecionar idioma"
      >
        <FiGlobe size={16} /> <span><small>IDIOMA</small>{selected.label}</span>
        <FiChevronDown className={open ? styles.chevronOpen : ''} size={16} />
      </button>

      {open && (
        <div className={styles.translateOptions}>
          {options.map(lang => (
            <button
              key={lang.code}
              className={styles.translateOption}
              onClick={() => changeLanguage(lang.code)}
            >
              <span className={styles.languageCode}>{lang.code.toUpperCase()}</span><span>{lang.label}</span><FiCheck size={15} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TranslateBoxComponent;
