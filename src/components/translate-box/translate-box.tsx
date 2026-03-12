'use client';

import { useState } from 'react';
import styles from './translate-box.module.scss';
import { FiChevronDown, FiGlobe } from 'react-icons/fi';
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
      >
        <FiGlobe size={16} color="#1947B8" /> {selected.label}{' '}
        <FiChevronDown size={16} color="#1947B8" />
      </button>

      {open && (
        <div className={styles.translateOptions}>
          {options.map(lang => (
            <button
              key={lang.code}
              className={styles.translateOption}
              onClick={() => changeLanguage(lang.code)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TranslateBoxComponent;
