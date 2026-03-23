import { BlogDetailTag } from '@/presentation/blog-detail';

import { getPostBySlug } from '@/services/strapi';
import { notFound } from 'next/navigation';

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;

  const post = await getPostBySlug(slug, locale);

  if (!post) return notFound();

  return <BlogDetailTag post={post} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;

  const post = await getPostBySlug(slug, locale);

  if (!post) {
    return {
      title: 'Post não encontrado',
      description: 'Este conteúdo não existe',
    };
  }

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.summary,
    openGraph: {
      images: [
        {
          url: post.image?.url,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}
