import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import '../styles/base/_global.scss';
import { LayoutTag } from '@/components/layout';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Teltec Data',
  description: 'Transforme sua gestão em nuvem com segurança',
  icons: {
    icon: '/assets/teltec-logo.png',
  },
};

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          strategy="afterInteractive"
          async
          src="https://d335luupugsy2.cloudfront.net/js/loader-scripts/82d6304e-7bac-46b1-85e6-6f6864449f7f-loader.js"
        />
      </head>
      <body className={dmSans.className}>
        <LayoutTag>{children}</LayoutTag>
      </body>
    </html>
  );
}
