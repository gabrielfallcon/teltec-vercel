'use client';

import { useRouter } from 'next/navigation';

export function useRedirect() {
  const router = useRouter();

  function redirectTo(path: string) {
    router.push(path);
  }

  return { redirectTo };
}
