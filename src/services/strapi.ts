import { PartnerItemFromAPI } from '@/interfaces/partner';
import { Post } from '@/interfaces/post';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { Topic } from '@/interfaces/topic';
import { BannerFromAPI, HomeItemFromAPI } from '@/interfaces/home';

const API_URL = 'https://abundant-diamond-dbc23c137e.strapiapp.com/api';

// 🔐 FETCH 100% SEGURO (NUNCA QUEBRA)
async function safeFetch<T>(
  url: string,
  fallback: T,
  options?: RequestInit
): Promise<T> {
  try {
    const res = await fetch(url, options);

    if (!res.ok) {
      console.error('API ERROR:', url, res.status);
      return fallback;
    }

    const text = await res.text();

    try {
      return JSON.parse(text);
    } catch {
      console.error('INVALID JSON:', url, text.slice(0, 100));
      return fallback;
    }
  } catch (error) {
    console.error('FETCH ERROR:', url, error);
    return fallback;
  }
}

// ---- POSTS ----
export async function getPosts(locale: string): Promise<Post[]> {
  const data = await safeFetch<{ data: Post[] }>(
    `${API_URL}/posts?locale=${locale}&populate[author][populate]=photo&populate=topic&pagination[pageSize]=100&sort=createdAt:desc`,
    { data: [] },
    { next: { revalidate: 3600 } }
  );

  return data.data ?? [];
}

export async function getPostBySlug(slug: string, locale: string) {
  const data = await safeFetch<{ data: Post[] }>(
    `${API_URL}/posts?locale=${locale}&filters[slugId][$eq]=${slug}&populate[author][populate]=photo&populate[image][fields]=url,alternativeText,width,height&populate[imageMobile][fields]=url,alternativeText,width,height`,
    { data: [] }
  );

  return data.data?.[0] ?? null;
}

// ---- PARTNERS ----
export async function getPartners(
  locale: string
): Promise<PartnerItemFromAPI[]> {
  const data = await safeFetch<{ data: PartnerItemFromAPI[] }>(
    `${API_URL}/partner-details?locale=${locale}&populate=*`,
    { data: [] },
    { next: { revalidate: 86400 } }
  );

  return data.data ?? [];
}

// ---- HOME ----
export async function getHome(): Promise<HomeItemFromAPI | null> {
  const data = await safeFetch<{ data: HomeItemFromAPI[] }>(
    `${API_URL}/homes`,
    { data: [] },
    { next: { revalidate: 86400 } }
  );

  return data.data?.[0] ?? null;
}

export async function getBannersHome(locale: string): Promise<BannerFromAPI[]> {
  const data = await safeFetch<{ data: BannerFromAPI[] }>(
    `${API_URL}/content-banner-homes?locale=${locale}&populate[imageDesktop][populate]=*&populate[imageMobile][populate]=*`,
    { data: [] },
    { next: { revalidate: 21600 } }
  );

  return data.data ?? [];
}

// ---- TOPICS ----
export async function getTopics(): Promise<Topic[]> {
  const data = await safeFetch<{ data: Topic[] }>(
    `${API_URL}/topics`,
    { data: [] },
    { next: { revalidate: 86400 } }
  );

  return data.data ?? [];
}

// ---- SERVICES ----
export async function getServices(
  locale: string
): Promise<ServiceItemFromAPI[]> {
  const data = await safeFetch<{ data: ServiceItemFromAPI[] }>(
    `${API_URL}/services?locale=${locale}&populate=*`,
    { data: [] },
    { next: { revalidate: 86400 } }
  );

  return data.data ?? [];
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItemFromAPI | null> {
  const data = await safeFetch<{ data: ServiceItemFromAPI[] }>(
    `${API_URL}/services?filters[slug][$eq]=${slug}&populate[image][fields]=url,alternativeText,width,height&populate[category]=*`,
    { data: [] },
    { next: { revalidate: 21600 } }
  );

  return data.data?.[0] ?? null;
}

export async function getServiceById(
  id: number
): Promise<ServiceItemFromAPI | null> {
  const data = await safeFetch<{ data: ServiceItemFromAPI | null }>(
    `${API_URL}/services/${id}`,
    { data: null },
    { next: { revalidate: 21600 } }
  );

  return data.data ?? null;
}
