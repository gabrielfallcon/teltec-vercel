'use client';

import { Post } from '@/interfaces/post';
import styles from './blog-post-card.module.scss';
import Image from 'next/image';

interface BlogPostCardProps {
  post: Post;
  highlight?: boolean;
}

function BlogPostCardComponent({ post, highlight }: BlogPostCardProps) {
  const profileUrl =
    post.author?.photo?.formats?.thumbnail?.url ??
    post.author?.photo?.url ??
    '/default-profile.png'; // fallback

  return (
    <div className={`${styles.card} ${highlight ? styles.highlight : ''}`}>
      <span className={styles?.readingTime}>
        {post.readingTime} min de leitura
      </span>

      <div>
        <h3 className={styles.title}>{post?.title}</h3>
        <p className={styles.subtitle}>{post?.summary}</p>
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
    </div>
  );
}

export default BlogPostCardComponent;
