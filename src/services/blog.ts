import { api } from './api';

export const getPosts = async () => {
  const res = await api.get('/api/posts?populate=*'); // populate=* traz imagens e relacionamentos
  return res.data.data;
};

export const getPostBySlug = async (slug: string) => {
  const res = await api.get(`/api/posts?filters[slug][$eq]=${slug}&populate=*`);
  return res.data.data[0]; // retorna um único post
};
