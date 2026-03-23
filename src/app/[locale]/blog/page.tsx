import { BlogTag } from '@/presentation';
import { getPosts, getTopics } from '@/services/strapi';

export const revalidate = 300; // 5 min de cache

export default async function Blog({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const posts = await getPosts(locale);
  const topics = await getTopics();

  return <BlogTag posts={posts} listTopics={topics} />;
}
