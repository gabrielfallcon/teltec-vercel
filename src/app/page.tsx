import { HomeTag } from '@/presentation/home';
import { fetchHome } from '@/services/strapi';

export default async function Home() {
  const homeList = await fetchHome();

  return <HomeTag homeList={homeList} />;
}
