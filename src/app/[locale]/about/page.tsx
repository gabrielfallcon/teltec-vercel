import { AboutTag } from '@/presentation';
import { getListProccess, getTeltecValues } from './constants/about';

export default async function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { locale } = await params;

  const listProccessData = await getListProccess(locale);
  const teltecValuesData = await getTeltecValues(locale);

  return (
    <AboutTag listProccess={listProccessData} teltecValues={teltecValuesData} />
  );
}
