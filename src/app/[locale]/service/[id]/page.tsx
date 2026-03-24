import { ServiceDetailTag } from '@/presentation';
import { getServices } from '@/services/strapi';
import { TypeService } from '@/interfaces/service';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string; locale }>;
}) {
  const { id, locale } = await params;

  const services = await getServices(locale);

  return <ServiceDetailTag serviceList={services} id={id as TypeService} />;
}
