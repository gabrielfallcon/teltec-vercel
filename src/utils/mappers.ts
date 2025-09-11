import { PartnerItemFromAPI } from '@/interfaces/partner';

export const getPartnerByType = (
  partnerName: string,
  partners: PartnerItemFromAPI[]
): PartnerItemFromAPI | undefined => {
  return partners.find(
    partner =>
      partner.nomeDoParceiro.toLowerCase() === partnerName.toLowerCase()
  );
};
