import { PartnerItemFromAPI } from '@/interfaces/partner';
import { Post } from '@/interfaces/post';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { Topic } from '@/interfaces/topic';
import { BannerFromAPI, HomeItemFromAPI } from '@/interfaces/home';
import { cachedFetch } from './api';

const API_URL = 'https://abundant-diamond-dbc23c137e.strapiapp.com/api';

// ---- POSTS ----
export async function getPosts(locale: string): Promise<Post[]> {
  // const baseUrl = `http://localhost:3000`;
  // const baseUrl = `https://teltecdata.com`;

  console.log(locale, 'lcale insp');

  const res = await fetch(`${API_URL}/posts?locale=${locale}&populate[author][populate]=photo&populate=topic&pagination[pageSize]=100&sort=createdAt:desc`);

  if (!res.ok) {
    const text = await res.text();
    console.error('POST API ERROR:', text);
    throw new Error('Failed to fetch posts');
  }

  const data = await res.json()

  return data.data
}

export async function getPostBySlug(slug: string, locale: string) {
  //const baseUrl = `https://teltecdata.com`;

  const res = await fetch(
    `${API_URL}/posts?locale=${locale}&filters[slugId][$eq]=${slug}&populate[author][populate]=photo&populate[image][fields]=url,alternativeText,width,height&populate[imageMobile][fields]=url,alternativeText,width,height`
  );
  const data = await res.json()

  return data.data[0] ?? null
}

// ---- PARTNERS ----
export async function getPartners(locale): Promise<PartnerItemFromAPI[]> {
  const url = `${API_URL}/partner-details?locale=${locale}&populate=*`;
  const res = await cachedFetch<{ data: PartnerItemFromAPI[] }>(url, 86400);
  return res.data;
}

// ---- HOME ----
export async function getHome(): Promise<HomeItemFromAPI> {
  const url = `${API_URL}/homes`;
  const res = await cachedFetch<{ data: HomeItemFromAPI[] }>(url, 86400);
  return res.data[0];
}

export async function getBannersHome(): Promise<BannerFromAPI[]> {
  const url = `${API_URL}/content-banner-homes?populate[imageDesktop][populate]=*&populate[imageMobile][populate]=*`;
  const res = await cachedFetch<{ data: BannerFromAPI[] }>(url, 21600);
  return res.data;
}

// ---- TOPICS ----
export async function getTopics(): Promise<Topic[]> {
  const url = `${API_URL}/topics`;
  const res = await cachedFetch<{ data: Topic[] }>(url, 86400);
  return res.data;
}

// ---- SERVICES ----
export async function getServices(
  locale: string
): Promise<ServiceItemFromAPI[]> {
  const url = `${API_URL}/services?locale=${locale}&populate=*`;

  const res = await fetch(url, {
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    const text = await res.text();
    console.error('STRAPI ERROR:', text);
    throw new Error('Failed to fetch services');
  }

  const data = await res.json();

  return data.data;
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItemFromAPI | null> {
  const url = `${API_URL}/services?filters[slug][$eq]=${slug}&populate[image][fields]=url,alternativeText,width,height&populate[category]=*`;
  const res = await cachedFetch<{ data: ServiceItemFromAPI[] }>(url, 21600);
  return res.data[0] ?? null;
}

export async function getServiceById(
  id: number
): Promise<ServiceItemFromAPI | null> {
  const url = `${API_URL}/services/${id}`;
  const res = await cachedFetch<{ data: ServiceItemFromAPI | null }>(
    url,
    21600
  );
  return res.data;
}
