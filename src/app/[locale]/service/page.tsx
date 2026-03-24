import { ServiceTag } from '@/presentation';
import { getServices } from '@/services/strapi';

export default async function Service({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const services = await getServices(locale);

  return <ServiceTag serviceList={services ? services : []} />;
}
