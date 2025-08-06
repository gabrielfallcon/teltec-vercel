'use client';

import { BannerStaticTag, ContentTag } from '@/components';
import { Post } from '@/interfaces/post';
import Image from 'next/image';
import styles from './blog-detail.module.scss';
import { formatDate, getShareUrls, richTextToHTML } from '@/utils/utils';
import { useState } from 'react';
import Link from 'next/link';

interface IBlogDetailProps {
  post: Post;
}

function BlogDetailComponent({ post }: IBlogDetailProps) {
  const [copied, setCopied] = useState(false);

  const postUrl = window.location.href;
  const postTitle = post.title;

  const { copy, instagram, linkedin, whatsapp } = getShareUrls(
    postUrl,
    postTitle
  );

  const htmlDesc01 = richTextToHTML(post.description01);
  const htmlDesc02 = richTextToHTML(post.description02);
  const htmlDesc03 = richTextToHTML(post.description03);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar link', err);
    }
  };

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
                />
                {post.readingTime} min de leitura
              </span>
              <span>Publicado em {formatDate(post.createdAt)}</span>
              <span>Por {post.author.name}</span>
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
                />
                Compartilhe
              </span>
              <Link href={whatsapp}>
                <Image
                  alt="Whatsapp"
                  src="/assets/png/whatsapp.png"
                  className={styles.imgMidia}
                  height={24}
                  width={24}
                />
              </Link>
              <Link href={linkedin}>
                <Image
                  alt="Linkedin"
                  src="/assets/png/linkedin.png"
                  className={styles.imgMidia}
                  height={24}
                  width={24}
                />
              </Link>
              <Link href={instagram}>
                <Image
                  alt="Instagram"
                  src="/assets/png/instagram.png"
                  className={styles.imgMidia}
                  height={24}
                  width={24}
                />
              </Link>
              <div>
                {copied ? (
                  'Copiado!'
                ) : (
                  <Image
                    alt="Copiar link"
                    src="/assets/png/copy.png"
                    className={styles.imgMidia}
                    height={10}
                    width={20}
                    onClick={handleCopy}
                  />
                )}
              </div>
            </div>
          </div>

          {post.image && (
            <Image
              alt={post.title}
              src={post?.image?.formats?.large?.url || ''}
              className={styles.imgBlog}
              height={400}
              width={500}
            />
          )}

          {post.subtitle01 && (
            <h2 className={styles.subtitle}>{post.subtitle01}</h2>
          )}

          {post.description01 && (
            <p className={styles.description}>
              <div dangerouslySetInnerHTML={{ __html: htmlDesc01 }} />
            </p>
          )}

          {post.subtitle02 && (
            <h2 className={styles.subtitle}>{post.subtitle02}</h2>
          )}

          {post.description02 && (
            <p className={styles.description}>
              <div dangerouslySetInnerHTML={{ __html: htmlDesc02 }} />
            </p>
          )}

          {post.subtitle03 && (
            <h2 className={styles.subtitle}>{post.subtitle03}</h2>
          )}

          {post.description03 && (
            <p className={styles.description}>
              <div dangerouslySetInnerHTML={{ __html: htmlDesc03 }} />
            </p>
          )}
        </div>
      </ContentTag>
    </>
  );
}

export default BlogDetailComponent;
