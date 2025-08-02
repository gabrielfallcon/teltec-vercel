// lib/strapi.ts
import { api } from './api';
import { Post } from '@/interfaces/post';

export async function fetchPosts(): Promise<Post[]> {
  const { data } = await api.get(`posts?populate[author][populate]=photo`);
  return data.data as Post[];
}

export async function fetchPostById(id: string | number): Promise<Post> {
  const { data } = await api.get(
    `posts/${id}?populate[author][populate]=photo&populate=image`
  );
  return data.data as Post;
}
