import { getTranslations } from 'next-intl/server';

export interface ProccessProps {
  icon: string;
  summary: string;
  info: string;
}

export interface TeltecValuesProps {
  title: string;
  description: string;
}

export async function getListProccess(
  locale: string
): Promise<ProccessProps[]> {
  const t = await getTranslations({
    locale,
    namespace: 'About.contentProccess',
  });

  return [
    {
      icon: '/assets/png/comunity.png',
      summary: t('listproccess.item01.description'),
      info: t('listproccess.item01.title'),
    },
    {
      icon: '/assets/png/cloud.png',
      summary: t('listproccess.item02.description'),
      info: t('listproccess.item02.title'),
    },
    {
      icon: '/assets/png/ecosystem.png',
      summary: t('listproccess.item03.description'),
      info: t('listproccess.item03.title'),
    },
    {
      icon: '/assets/png/file.png',
      summary: t('listproccess.item04.description'),
      info: t('listproccess.item04.title'),
    },
    {
      icon: '/assets/png/invest-monitor.png',
      summary: t('listproccess.item05.description'),
      info: t('listproccess.item05.title'),
    },
    {
      icon: '/assets/png/customer.png',
      summary: t('listproccess.item06.description'),
      info: t('listproccess.item06.title'),
    },
  ];
}

export async function getTeltecValues(
  locale: string
): Promise<TeltecValuesProps[]> {
  const t = await getTranslations({
    locale,
    namespace: 'About.contentProccess',
  });

  return [
    {
      title: t('contentValues.item01.title'),
      description: t('contentValues.item01.description'),
    },
    {
      title: t('contentValues.item02.title'),
      description: t('contentValues.item02.description'),
    },
    {
      title: t('contentValues.item03.title'),
      description: t('contentValues.item03.description'),
    },
  ];
}
