import { PartnerDetailTag } from '@/presentation';
import { getPartners } from '@/services/strapi';

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id, locale } = await params;

  const partners = await getPartners(locale);

  return <PartnerDetailTag partnerName={id} partners={partners} />;
}
