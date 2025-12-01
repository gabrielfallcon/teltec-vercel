// lib/strapi.ts
import { PartnerItemFromAPI } from '@/interfaces/partner';
import { api } from './api';
import { Post } from '@/interfaces/post';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { Topic } from '@/interfaces/topic';
import { BannerFromAPI, HomeItemFromAPI } from '@/interfaces/home';

export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(
    `https://abundant-diamond-dbc23c137e.strapiapp.com/api/posts?populate[author][populate]=photo&populate=topic&pagination[page]=1&pagination[pageSize]=100&sort=createdAt:desc`,
    // `https://abundant-diamond-dbc23c137e.strapiapp.com/api/posts?populate[author][populate]=photo&populate=topic`,
    {
      next: { revalidate: 60 }, // ISR de 60s
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!res.ok) throw new Error('Erro ao buscar posts');

  const { data } = await res.json();
  return data as Post[];
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  const res = await fetch(
    `https://abundant-diamond-dbc23c137e.strapiapp.com/api/posts?filters[slugId][$eq]=${slug}&populate[author][populate]=photo&populate[image][populate]=*&populate[imageMobile][populate]=*`,
    {
      next: { revalidate: 60 }, // ISR de 60s
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!res.ok) throw new Error('Erro ao buscar post');

  const { data } = await res.json();
  return data[0];
}

export async function fetchPartners(): Promise<PartnerItemFromAPI[]> {
  const res = await fetch(
    'https://abundant-diamond-dbc23c137e.strapiapp.com/api/partner-details',
    {
      next: { revalidate: 60 }, // ISR de 60s
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!res.ok) throw new Error('Erro ao buscar parceiros');

  const { data } = await res.json();
  return data as PartnerItemFromAPI[];
}

export async function fetchHome(): Promise<HomeItemFromAPI> {
  const res = await fetch(
    'https://abundant-diamond-dbc23c137e.strapiapp.com/api/homes',
    {
      next: { revalidate: 60 }, //ISR de 60s
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!res.ok) throw new Error('Erro ao buscar parceiros');

  const { data } = await res.json();

  return data[0] as HomeItemFromAPI;
}

export async function fetchBannersHome(): Promise<BannerFromAPI[]> {
  const res = await fetch(
    'https://abundant-diamond-dbc23c137e.strapiapp.com/api/content-banner-homes?populate[imageDesktop][populate]=*&populate[imageMobile][populate]=*',
    {
      next: { revalidate: 60 }, // ISR de 60s
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!res.ok) throw new Error('Erro ao buscar banners');

  const { data } = await res.json();

  return data as BannerFromAPI[];
}

export async function fetchTopics(): Promise<Topic[]> {
  const { data } = await api.get('/topics');
  return data.data as Topic[];
}

export async function fetchServices(): Promise<ServiceItemFromAPI[]> {
  const { data } = await api.get(`services`);
  return data.data as ServiceItemFromAPI[];
}

export async function fetchServiceBySlug(
  slug: string
): Promise<ServiceItemFromAPI | null> {
  const { data } = await api.get(
    `services?filters[slug][$eq]=${slug}&populate[image][populate]=*&populate[category]=*`
  );

  return data.data.length > 0 ? (data.data[0] as ServiceItemFromAPI) : null;
}

export async function fetchServiceById(
  id: number
): Promise<ServiceItemFromAPI | null> {
  const { data } = await api.get<{ data: ServiceItemFromAPI | null }>(
    `/services/${id}`
  );
  return data.data;
}
