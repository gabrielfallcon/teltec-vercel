import { BlogTag } from '@/presentation';
import { getPosts, getTopics } from '@/services/strapi';

export const revalidate = 60 * 5; // 5 min de cache

export default async function Blog() {
  const posts = await getPosts();
  const topics = await getTopics();

  return <BlogTag posts={posts} listTopics={topics} />;
}
