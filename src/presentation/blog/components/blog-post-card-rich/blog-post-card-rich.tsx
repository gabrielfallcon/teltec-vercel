import { ButtonTag } from '@/components';
import { Post } from '@/interfaces/post';
import { Link } from '@/i18n/navigation';
import styles from './blog-post-card-rich.module.scss';

interface BlogPostCardRichProps {
  post: Post;
}

function BlogPostCardRichComponent({ post }: BlogPostCardRichProps) {
  return (
    <Link
      className={styles.cardRich}
      href={post?.richMaterialUrl || ''}
      target="_blank"
    >
      <h3 className={styles.title}>{post?.title}</h3>
      <p className={styles.subtitle}>{post?.summary}</p>

      <ButtonTag
        label="Saiba mais"
        size="sm"
        variant="primary"
        path={undefined}
      />
    </Link>
  );
}

export default BlogPostCardRichComponent;
