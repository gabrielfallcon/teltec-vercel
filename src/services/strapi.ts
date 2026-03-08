import { PartnerItemFromAPI } from '@/interfaces/partner';
import { Post } from '@/interfaces/post';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { Topic } from '@/interfaces/topic';
import { BannerFromAPI, HomeItemFromAPI } from '@/interfaces/home';
import { cachedFetch } from './api';
import { getLocale } from 'next-intl/server';

const API_URL = 'https://abundant-diamond-dbc23c137e.strapiapp.com/api';

// const baseUrl = 'process.env.NEXT_PUBLIC_SITE_URL' ?? 'http://localhost:3000';

// ---- POSTS ----
export async function getPosts(): Promise<Post[]> {
  const locale = await getLocale();
  const baseUrl = `https://teltecdata.com.br/${locale}/`;

  const res = await fetch(`${baseUrl}/api/strapi/posts`);

  const data = await res.json();

  return data;
}

export async function getPostBySlug(slug: string) {
  const locale = await getLocale();
  const baseUrl = `https://teltecdata.com.br/${locale}/`;

  const res = await fetch(`${baseUrl}/api/strapi/posts/${slug}`);
  return res.json();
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
