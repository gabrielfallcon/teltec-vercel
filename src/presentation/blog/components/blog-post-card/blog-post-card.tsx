import { Post } from '@/types';
import styles from './blog-post-card.module.scss';
import Image from 'next/image';

interface BlogPostCardProps {
  post: Post;
  highlight?: boolean;
}

function BlogPostCardComponent({ post, highlight }: BlogPostCardProps) {
  return (
    <div className={`${styles.card} ${highlight ? styles.highlight : ''}`}>
      <span className={styles.readingTime}>{post.readingTime}</span>

      <div>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.subtitle}>{post.summary}</p>
      </div>

      <div className={styles.footer}>
        <Image
          src={post.author.photo}
          alt={post.author.name}
          width={56}
          height={56}
          className={styles.profilePhoto}
        />
        <div className={styles.infoProfile}>
          <span className={styles.author}>{post.author.name}</span>
          <span className={styles.date}>{post.publishedAt}</span>
        </div>
      </div>
    </div>
  );
}

export default BlogPostCardComponent;
