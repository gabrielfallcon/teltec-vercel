import { ServiceTag } from '@/presentation';
import { fetchServices } from '@/services/strapi';

export default async function Service() {
  const services = await fetchServices();

  return <ServiceTag serviceList={services ? services : []} />;
}
