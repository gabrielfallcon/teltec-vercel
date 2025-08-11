import { BlogTag } from '@/presentation';
import { fetchPosts } from '@/services/strapi';

export const dynamic = 'force-dynamic';

export default async function Blog() {
  const posts = await fetchPosts();

  return <BlogTag posts={posts} />;
}
