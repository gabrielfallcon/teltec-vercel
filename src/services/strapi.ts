// lib/strapi.ts
import { api } from './api';
import { Post } from '@/interfaces/post';
import { ServiceItemFromAPI } from '@/interfaces/service';
import { Topic } from '@/interfaces/topic';

export async function fetchPosts(): Promise<Post[]> {
  const { data } = await api.get(
    `posts?populate[author][populate]=photo&populate=topic`
  );
  return data.data as Post[];
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  const { data } = await api.get(
    `posts?filters[slugId][$eq]=${slug}&populate[author][populate]=photo&populate[image][populate]=*&populate[imageMobile][populate]=*`
  );

  return data.data.length > 0 ? (data.data[0] as Post) : null;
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
