import { ButtonTag } from '@/components';
import { Post } from '@/interfaces/post';
import { Link } from '@/i18n/navigation';
import styles from './blog-post-card-rich.module.scss';
import { highlightText } from '@/utils/utils';

interface BlogPostCardRichProps {
  post: Post;
  search?: string;
}

function BlogPostCardRichComponent({ post, search }: BlogPostCardRichProps) {
  return (
    <Link
      className={styles.cardRich}
      href={post?.richMaterialUrl || ''}
      target="_blank"
    >
      {/* <h3 className={styles.title}>{post?.title}</h3>
      <p className={styles.subtitle}>{post?.summary}</p> */}

      <h3
        className={styles.title}
        dangerouslySetInnerHTML={{
          __html: highlightText(post.title, search || ''),
        }}
      />
      <p
        className={styles.subtitle}
        dangerouslySetInnerHTML={{
          __html: highlightText(post.summary, search || ''),
        }}
      />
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
