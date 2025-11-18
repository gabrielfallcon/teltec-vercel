import { BlogDetailTag } from '@/presentation/blog-detail';
import type { Metadata } from 'next';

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

// export async function generateMetadata({
//   params,
// }: {
//   params: Promise<{ slug: string }> | { slug: string };
// }) {
//   const post = await fetchPostBySlug((params?.slug);

//   if (!post) {
//     return {
//       title: 'Post não encontrado',
//       description: 'Este conteúdo não existe.',
//     };
//   }

//   const ogImage = post.image?.url
//     ? post.image.url.startsWith('http')
//       ? post.image.url
//       : `https://seusite.com${post.image.url}`
//     : 'https://seusite.com/default-og-image.png';

//   return {
//     title: post.title,
//     description: post.summary,
//     openGraph: {
//       title: post.title,
//       description: post.summary,
//       type: 'article',
//       url: `https://seusite.com/blog/${params.slug}`,
//       images: [
//         {
//           url: ogImage,
//           width: 1200,
//           height: 630,
//         },
//       ],
//     },
//     twitter: {
//       card: 'summary_large_image',
//       title: post.title,
//       description: post.summary,
//       images: [ogImage],
//     },
//   };
// }

export async function generateMetadata(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  { params }: { params: any } // mantém compatibilidade com .next/types
): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams.slug;

  const post = await fetchPostBySlug(slug);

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
      url: `https://seusite.com/blog/${slug}`,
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
