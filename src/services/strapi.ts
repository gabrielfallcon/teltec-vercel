// lib/strapi.ts
import { api } from './api';
import { Post } from '@/interfaces/post';
import { Topic } from '@/interfaces/topic';

export async function fetchPosts(): Promise<Post[]> {
  const { data } = await api.get(
    `posts?populate[author][populate]=photo&populate=topic`
  );
  return data.data as Post[];
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  const { data } = await api.get(
    `posts?filters[slug][$eq]=${slug}&populate[author][populate]=photo&populate[image][populate]=*&populate[imageMobile][populate]=*`
  );

  return data.data.length > 0 ? (data.data[0] as Post) : null;
}

export async function fetchTopics(): Promise<Topic[]> {
  const { data } = await api.get('/topics');
  return data.data as Topic[];
}
