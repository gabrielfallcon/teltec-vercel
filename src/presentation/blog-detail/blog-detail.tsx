import { BannerStaticTag, ContentTag } from '@/components';
import { Post } from '@/interfaces/post';
import Image from 'next/image';
import styles from './blog-detail.module.scss';

interface IBlogDetailProps {
  post: Post;
}

function BlogDetailComponent({ post }: IBlogDetailProps) {
  return (
    <>
      <BannerStaticTag
        backgroundColor="#1947B8"
        title={post.title}
        description={post.summary}
      />
      <ContentTag>
        <div className={styles.contentBlog}>
          <Image
            alt={post.title}
            src={post.image.formats.large?.url || ''}
            className={styles.imgBlog}
            height={400}
            width={500}
          />

          {post.subtitle01 && (
            <h2 className={styles.subtitle}>{post.subtitle01}</h2>
          )}

          {post.description01 && (
            <p className={styles.description}>{post.description01}</p>
          )}

          {post.subtitle02 && (
            <h2 className={styles.subtitle}>{post.subtitle02}</h2>
          )}

          {post.description02 && (
            <p className={styles.description}>{post.description02}</p>
          )}

          {post.subtitle03 && (
            <h2 className={styles.subtitle}>{post.subtitle03}</h2>
          )}

          {post.description03 && (
            <p className={styles.description}>{post.description03}</p>
          )}
        </div>
      </ContentTag>
    </>
  );
}

export default BlogDetailComponent;
