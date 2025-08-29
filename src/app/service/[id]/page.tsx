import { ServiceDetailTag } from '@/presentation';
import { fetchServices } from '@/services/strapi';
import { TypeService } from '@/interfaces/service';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const services = await fetchServices();

  return <ServiceDetailTag serviceList={services} id={id as TypeService} />;
}
