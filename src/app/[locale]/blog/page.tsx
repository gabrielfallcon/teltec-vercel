import { BlogTag } from '@/presentation';
import { getPosts, getTopics } from '@/services/strapi';
import { getLocale } from 'next-intl/server';

export const revalidate = 300; // 5 min de cache

export default async function Blog() {
  const locale = await getLocale();
  const posts = await getPosts(locale);
  const topics = await getTopics();

  return <BlogTag posts={posts} listTopics={topics} />;
}
