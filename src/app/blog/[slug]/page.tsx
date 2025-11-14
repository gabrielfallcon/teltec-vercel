import { BlogDetailTag } from '@/presentation/blog-detail';
import { fetchPostBySlug } from '@/services/strapi';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const post = await fetchPostBySlug(slug);

  if (!post) return notFound();

  return <BlogDetailTag post={post} />;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = await fetchPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post não encontrado',
      description: 'Este conteúdo não existe.',
    };
  }

  const ogImage = post.image?.url
    ? post.image.url.startsWith('http')
      ? post.image.url
      : `https://seusite.com${post.image.url}`
    : 'https://seusite.com/default-og-image.png';

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      url: `https://seusite.com/blog/${params.slug}`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: [ogImage],
    },
  };
}
