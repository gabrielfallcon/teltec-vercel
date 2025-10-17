import { BannerData } from '@/components/banner/banner';
import { BannerFromAPI } from '@/interfaces/home';
import { HomeTag } from '@/presentation/home';
import { fetchBannersHome, fetchHome } from '@/services/strapi';

export const metadata = {
  title: 'Teltec Data',
  description: 'Transformações digitais para empresas e instituições',
  openGraph: {
    title: 'Teltec Data',
    description: 'Transformações digitais para empresas e instituições',
    url: 'https://www.teltecdata.com.br',
    siteName: 'Teltec Data',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default async function Home() {
  const homeList = await fetchHome();
  const bannerHome: BannerFromAPI[] = await fetchBannersHome();

  console.log(bannerHome, 'inpsec');

  const banners = bannerHome.map(b => ({
    imageDesktop: b.imageDesktop?.url
      ? `https://abundant-diamond-dbc23c137e.strapiapp.com/${b.imageDesktop.url}`
      : '',
    imageMobile: b.imageMobile?.url
      ? `https://abundant-diamond-dbc23c137e.strapiapp.com/${b.imageMobile.url}`
      : '',
    title: b.title,
    buttonName: b.buttonName,
    buttonPath: b.buttonPath,
    colorText: b.colorText,
    position: b.position,
  }));

  return <HomeTag homeList={homeList} banners={bannerHome} />;
}
