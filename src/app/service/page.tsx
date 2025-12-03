import { ServiceTag } from '@/presentation';
import { getServices } from '@/services/strapi';

export default async function Service() {
  const services = await getServices();

  return <ServiceTag serviceList={services ? services : []} />;
}
