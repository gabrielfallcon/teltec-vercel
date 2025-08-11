// lib/strapi.ts
import { api } from './api';
import { Post } from '@/interfaces/post';
import { Topic } from '@/interfaces/topic';

export async function fetchPosts(): Promise<Post[]> {
  const { data } = await api.get(
    `posts?populate[author][populate]=photo&populate=topic&populate=richMaterialUrl`
  );
  return data.data as Post[];
}

export async function fetchPostById(id: string | number): Promise<Post> {
  const { data } = await api.get(
    `posts/${id}?populate[author][populate]=photo&populate[image][populate]=*&populate[imageMobile][populate]=*`
  );
  return data.data as Post;
}

export async function fetchTopics(): Promise<Topic[]> {
  const { data } = await api.get('/topics');
  return data.data as Topic[];
}
