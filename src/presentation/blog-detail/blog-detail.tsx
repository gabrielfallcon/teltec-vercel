'use client';

import { BannerStaticTag, ContentTag } from '@/components';
import { Post } from '@/interfaces/post';
import Image from 'next/image';
import styles from './blog-detail.module.scss';
import { formatDate, getShareUrls } from '@/utils/utils';
import { useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { richTextToHTML } from '@/utils/format';
import { useTranslations } from 'next-intl';
interface IBlogDetailProps {
  post: Post;
}

function BlogDetailComponent({ post }: IBlogDetailProps) {
  const [copied, setCopied] = useState<boolean>(false);
  const [postUrl, setPostUrl] = useState<string>('');
  const t = useTranslations('BlogDetails');

  const postTitle = post.title;

  const { copy, instagram, linkedin, whatsapp } = getShareUrls(
    postUrl,
    postTitle
  );

  const htmlContent = richTextToHTML(post.content ?? '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar link', err);
    }
  };

  useEffect(() => {
    setPostUrl(window.location.href);
  }, []);
  return (
    <>
      <BannerStaticTag
        backgroundColor="#1947B8"
        title={post.title}
        description={post.summary}
      />
      <ContentTag>
        <div className={styles.contentBlog}>
          <div className={styles.contentTimeListen}>
            <div className={styles.infoTime}>
              <span>
                {' '}
                <Image
                  alt="Timer"
                  src="/assets/png/timer.png"
                  className={styles.imgMidia}
                  height={20}
                  width={17}
                  priority={false}
                />
                {post.readingTime} {t('readingTime')}
              </span>
              <span>
                {t('publishedOn')} {formatDate(post.createdAt)}
              </span>
              <span>
                {t('by')} {post?.author?.name}
              </span>
            </div>

            <div className={styles.boxMidia}>
              <span>
                <Image
                  alt="Compartilhar"
                  src="/assets/png/share.png"
                  className={styles.imgMidia}
                  height={19}
                  onClick={handleCopy}
                  width={17}
                  priority={false}
                />
                {t('share')}
              </span>
              <Link href={whatsapp}>
                <Image
                  alt="Whatsapp"
                  src="/assets/png/whatsapp.png"
                  className={styles.imgMidia}
                  height={24}
                  width={24}
                  priority={false}
                />
              </Link>
              <Link href={linkedin}>
                <Image
                  alt="Linkedin"
                  src="/assets/png/linkedin.png"
                  className={styles.imgMidia}
                  height={24}
                  width={24}
                  priority={false}
                />
              </Link>
              <Link href={instagram}>
                <Image
                  alt="Instagram"
                  src="/assets/png/instagram.png"
                  className={styles.imgMidia}
                  height={24}
                  width={24}
                  priority={false}
                />
              </Link>
              <div>
                {copied ? (
                  t('copied')
                ) : (
                  <Image
                    alt={t('copyLink')}
                    src="/assets/png/copy.png"
                    className={styles.imgMidia}
                    height={10}
                    width={20}
                    onClick={handleCopy}
                    priority={false}
                  />
                )}
              </div>
            </div>
          </div>

          {post.image && (
            <img
              alt={post.title}
              src={post?.image?.url || ''}
              className={styles.imgBlogDesk}
            />
          )}

          {post.imageMobile && (
            <img
              alt={post.title}
              src={post?.imageMobile?.url || ''}
              className={styles.imgBlogMobile}
            />
          )}

          {post.content && (
            <div className={styles.description}>
              <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
            </div>
          )}

          {post.videoUrl && (
            <div className={styles.contentVideo}>
              <iframe
                width="800"
                height="500"
                src={`https://www.youtube.com/embed/${post.videoUrl}`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>
      </ContentTag>
    </>
  );
}

export default BlogDetailComponent;
