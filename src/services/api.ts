import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://abundant-diamond-dbc23c137e.strapiapp.com/api/',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---- BASE GENÉRICA COM CACHE ----
export async function cachedFetch<T>(
  url: string,
  revalidate = 700,
  token = ''
): Promise<T> {
  const res = await fetch(url, {
    next: { revalidate },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  return data;
}
