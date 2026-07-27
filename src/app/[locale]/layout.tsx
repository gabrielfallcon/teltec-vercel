/* eslint-disable @next/next/inline-script-id */
import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import '../../styles/base/_global.scss';
import { LayoutTag } from '@/components/layout';
import Script from 'next/script';
import { ServiceProvider } from '@/context/ServiceContext';
import { locales } from '@/i18n';
import { getMessages } from 'next-intl/server';

import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Teltec Data | Soluções em Cloud, Cibersegurança e TI',
  description: 'Transformações digitais para empresas e instituições',
  openGraph: {
    title: 'Teltec Data',
    description: 'Soluções em Cloud, Cibersegurança e TI',
    url: 'https://teltecdata.com/',
    siteName: 'Teltec Data',
    images: [
      {
        url: 'https://abundant-diamond-dbc23c137e.media.strapiapp.com/Quem_Somos_f529574d43.jpg', // sua imagem OG
        width: 1200,
        height: 630,
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  icons: {
    icon: '/assets/teltec.svg',
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();

  let messages;

  try {
    messages = await getMessages({ locale });
  } catch {
    notFound();
  }
  return (
    <html lang={locale}>
      <head>
        <meta
          name="google-site-verification"
          content="XD_E_BIufz25vUbg0aSBELMaZfJq2lN1HaNBQoYVV8I"
        />

        <meta
          name="google-site-verification"
          content="Cowf8eIr0Xb2PYLZDke0uMh-j8XiaR4XP5X3Epfn7V4"
        />
        <meta
          name="description"
          content="Transformações digitais para empresas e instituições"
        />
        <meta property="og:site_name" content="Teltec Data" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Transformações digitais para empresas e instituições"
        />
        <meta
          name="adopt-website-id"
          content="866ab6ac-cb72-40f3-871b-660379e5ef93"
        />

        <title>Teltec Data | Soluções em Cloud, Cibersegurança e TI</title>

        {/* Scripts do RD Station */}
        <Script
          strategy="lazyOnload"
          async
          src="https://d335luupugsy2.cloudfront.net/js/loader-scripts/82d6304e-7bac-46b1-85e6-6f6864449f7f-loader.js"
        />

        {/* Google Analytics */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-JH4K10ZPHH"
        />

        <Script
          src="//tag.goadopt.io/injector.js?website_code=866ab6ac-cb72-40f3-871b-660379e5ef93"
          strategy="lazyOnload"
          className="adopt-injector"
        />

        <Script id="google-analytics" strategy="lazyOnload">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-JH4K10ZPHH');
        `}
        </Script>

        <Script
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '751190393919211');
          fbq('track', 'PageView');
        `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=751190393919211&ev=PageView&noscript=1"
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body className={dmSans.className}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ServiceProvider>
            <LayoutTag>{children}</LayoutTag>
          </ServiceProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
