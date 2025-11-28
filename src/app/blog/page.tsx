import { BlogTag } from '@/presentation';
import { fetchPosts } from '@/services/strapi';

export const revalidate = 60;

export default async function Blog() {
  const posts = await fetchPosts();

  return <BlogTag posts={posts} />;
}
