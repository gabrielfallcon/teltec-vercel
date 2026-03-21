import { BannerFromAPI, ClientProps } from '@/interfaces/home';
import { HomeTag } from '@/presentation/home';
import { getBannersHome, getPosts } from '@/services/strapi';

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
    image: 'https://teltecdata.com.br/assets/banners/banner-03-mobile.png',
  },
};

const listPaths: ClientProps[] = [
  { path: '/assets/png/logo-alpargatas.png' },
  { path: '/assets/png/logo-nstech.png' },
  { path: '/assets/png/logo-piracanjuba.png' },
  { path: '/assets/png/logo-gruposoma.png' },
  { path: '/assets/png/logo-graodireto.png' },
  { path: '/assets/png/logo-honda.png' },
  { path: '/assets/png/logo-insper.png' },
  { path: '/assets/png/logo-intelbras.png' },
  { path: '/assets/png/logo-restoque.png' },
  { path: '/assets/png/logo-totvs.png' },
  { path: '/assets/png/logo-vale.png' },
  { path: '/assets/png/GB_horizontal.png' },
];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const bannerHome: BannerFromAPI[] = await getBannersHome();
  const posts = await getPosts(locale);

  console.log('locale mudou?', locale);

  return (
    <HomeTag banners={bannerHome} clientList={listPaths} listPosts={posts} />
  );
}
