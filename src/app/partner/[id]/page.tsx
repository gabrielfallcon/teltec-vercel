import { PartnerDetailTag } from '@/presentation';
import { fetchPartners } from '@/services/strapi';

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const partners = await fetchPartners();

  return <PartnerDetailTag partnerName={id} partners={partners} />;
}
