import { BannerStaticTag } from '@/components';
import { Post } from '@/interfaces/post';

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
    </>
  );
}

export default BlogDetailComponent;
