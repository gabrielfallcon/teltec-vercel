import { AboutTag } from '@/presentation';
import { getListProccess, getTeltecValues } from './constants/about';
import { useLocale } from 'next-intl';

export default async function About() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const locale = useLocale();

  const listProccessData = await getListProccess(locale);
  const teltecValuesData = await getTeltecValues(locale);

  return (
    <AboutTag listProccess={listProccessData} teltecValues={teltecValuesData} />
  );
}
