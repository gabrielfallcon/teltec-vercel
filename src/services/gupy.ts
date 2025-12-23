import { CareersWrapper } from '@/interfaces/gupy';

const API_URL = 'https://api.gupy.io/api/v1';

const API_TOKEN = 'd9319f0a-1bf1-4295-8940-7cda9ac3d8fa';

export async function getJobs() {
  const res = await fetch(
    `${API_URL}/jobs?status=published&publicationType=external&careerPageId=217423&fields=all&perPage=16&page=1`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  if (!res.ok) throw new Error('Erro ao buscar vagas');
  const data: CareersWrapper = await res.json();

  return data; // array de jobs
}

export async function getJobById(jobId: number | string) {
  const res = await fetch(`${API_URL}/jobs?id=${jobId}&fields=all`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${API_TOKEN}`,
    },
  });

  if (!res.ok) {
    const error = await res.text();
    console.error(error);
    throw new Error('Erro ao buscar vaga');
  }

  const data: CareersWrapper = await res.json();

  return data.results[0];
}
