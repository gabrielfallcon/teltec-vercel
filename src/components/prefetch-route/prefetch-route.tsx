'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const routesToPrefetch = [
  '/service',
  '/service/cms',
  '/service/pms',
  '/service/isv',
  '/blog',
  '/blog?tab=blog',
  '/blog?tab=cases',
  '/blog?tab=materials',
  '/partner',
  '/partner/microsoft',
];

function PrefetchRoutesComponent() {
  const router = useRouter();

  console.log('prefetch done!');

  useEffect(() => {
    routesToPrefetch.forEach(route => {
      router.prefetch(route);
    });
  }, []);

  return null;
}

export default PrefetchRoutesComponent;
