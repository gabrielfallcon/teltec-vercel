import { PartnerItemFromAPI } from '@/interfaces/partner';
import { Post } from '@/interfaces/post';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { Topic } from '@/interfaces/topic';
import { BannerFromAPI, HomeItemFromAPI } from '@/interfaces/home';
import { cachedFetch } from './api';

const API_URL = 'https://abundant-diamond-dbc23c137e.strapiapp.com/api';

// ---- POSTS ----
export async function getPosts(): Promise<Post[]> {
  const url = `${API_URL}/posts?populate[author][populate]=photo&populate=topic&pagination[pageSize]=100&sort=createdAt:desc`;
  const res = await cachedFetch<{ data: Post[] }>(url);
  return res.data;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const url = `${API_URL}/posts?filters[slugId][$eq]=${slug}&populate[author][populate]=photo&populate[image][fields]=url,alternativeText,width,height&populate[imageMobile][fields]=url,alternativeText,width,height`;
  const res = await cachedFetch<{ data: Post[] }>(url, 86400);
  return res.data[0] ?? null;
}

// ---- PARTNERS ----
export async function getPartners(): Promise<PartnerItemFromAPI[]> {
  const url = `${API_URL}/partner-details`;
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
export async function getServices(): Promise<ServiceItemFromAPI[]> {
  const url = `${API_URL}/services`;
  const res = await cachedFetch<{ data: ServiceItemFromAPI[] }>(url, 86400);
  return res.data;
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
