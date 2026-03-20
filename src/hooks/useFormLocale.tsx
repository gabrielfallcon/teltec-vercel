import { useLocale } from 'next-intl';

export interface FormLocaleProps {
  en: string;
  pt: string;
  es: string;
}

export const useFormLocale = ({ en, es, pt }: FormLocaleProps) => {
  const locale = useLocale();

  if (locale === 'pt') return pt;

  if (locale === 'es') return es;

  if (locale === 'en') return en;

  return '';
};
