'use client';

import { Post } from '@/interfaces/post';
import styles from './blog-post-card.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { highlightText } from '@/utils/utils';

interface BlogPostCardProps {
  post: Post;
  highlight?: boolean;
  search?: string;
}

function BlogPostCardComponent({ post, highlight, search }: BlogPostCardProps) {
  const profileUrl =
    post.author?.photo?.formats?.thumbnail?.url ??
    post.author?.photo?.url ??
    '/default-profile.png'; // fallback

  return (
    <Link
      className={`${styles.card} ${highlight ? styles.highlight : ''}`}
      href={`/blog/${post.slugId}`}
    >
      <div className={styles?.readingTime}>
        <span>{post.type}</span>

        <p>{post.readingTime} min de leitura</p>
      </div>

      <div>
        {/* <h3 className={styles.title}>{post?.title}</h3> */}
        <h3
          className={styles.title}
          dangerouslySetInnerHTML={{
            __html: highlightText(post.title, search || ''),
          }}
        />
        {/* <p className={styles.subtitle}>{post?.summary}</p> */}
        <p
          className={styles.subtitle}
          dangerouslySetInnerHTML={{
            __html: highlightText(post.summary, search || ''),
          }}
        />
      </div>

      <div className={styles.footer}>
        <Image
          src={profileUrl}
          alt="image"
          width={56}
          height={56}
          className={styles.profilePhoto}
        />
        <div className={styles.infoProfile}>
          <span className={styles.author}>{post.author?.name}</span>
          <span className={styles.date}>
            {new Date(post?.publishedAt).toLocaleDateString('pt-BR')}
          </span>
        </div>
      </div>

      <div className={styles.contentHover}>
        <span className={styles.tag}>{post.type}</span>

        <h3 className={styles.title}>{post?.title}</h3>
        <p className={styles.subtitle}>{post?.summary}</p>

        <p className={styles.linkText}>
          Acessar Notícia <FiArrowUpRight color="#fafafa" size={18} />{' '}
        </p>
      </div>
    </Link>
  );
}

export default BlogPostCardComponent;
