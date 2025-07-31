import { BlogDetailTag } from '@/presentation/blog-detail';
import { fetchPostById } from '@/services/strapi';
import { notFound } from 'next/navigation';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = await fetchPostById(id);

  if (!post) return notFound();

  return <BlogDetailTag post={post} />;
}
