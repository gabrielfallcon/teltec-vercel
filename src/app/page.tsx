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

  return <HomeTag homeList={homeList} banners={bannerHome} />;
}
