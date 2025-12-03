import { PartnerDetailTag } from '@/presentation';
import { getPartners } from '@/services/strapi';

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const partners = await getPartners();

  return <PartnerDetailTag partnerName={id} partners={partners} />;
}
