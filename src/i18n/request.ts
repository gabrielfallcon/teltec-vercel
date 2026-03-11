import { getRequestConfig } from 'next-intl/server';
import { Locale, routing } from './routing';

export default getRequestConfig(async ({ locale }) => {
  const resolvedLocale: Locale = routing.locales.includes(locale as Locale)
    ? (locale as Locale)
    : routing.defaultLocale;

  return {
    locale: resolvedLocale,
    messages: {
      ...(await import(`../messages/${resolvedLocale}/common.json`)).default,
      ...(await import(`../messages/${resolvedLocale}/policy-security.json`))
        .default,
    },
  };
});
