import { BlogDetailTag } from '@/presentation/blog-detail';
import { fetchPostBySlug } from '@/services/strapi';
import { notFound } from 'next/navigation';

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await fetchPostBySlug(slug);

  if (!post) return notFound();

  return <BlogDetailTag post={post} />;
}
