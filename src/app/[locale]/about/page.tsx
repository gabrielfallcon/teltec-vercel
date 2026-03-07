import { AboutTag } from '@/presentation';
import { getListProccess, getTeltecValues } from './constants/about';
import { getLocale } from 'next-intl/server';

export default async function About() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const locale = await getLocale();

  const listProccessData = await getListProccess(locale);
  const teltecValuesData = await getTeltecValues(locale);

  return (
    <AboutTag listProccess={listProccessData} teltecValues={teltecValuesData} />
  );
}
