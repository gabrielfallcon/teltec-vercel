'use client';

import { useState } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import { FaPerson, FaTrophy, FaFolder } from 'react-icons/fa6';

import { ButtonTag, ContentTag } from '@/components';
import { Category, MenuBlogProps, Post } from '@/interfaces/post';

import styles from './sessionBlog.module.scss';
import { Link } from '@/i18n/navigation';
import { BlogPostCardRichTag } from '@/presentation/blog/components';
import { useTranslations } from 'next-intl';

const listMenuBlog: MenuBlogProps[] = [
  { icon: <FaPerson />, label: 'Blog', type: 'blog' },
  { icon: <FaTrophy />, label: 'Cases', type: 'case' },
  { icon: <FaFolder />, label: 'Materiais ricos', type: 'rich_material' },
];

interface SessionBlogProps {
  listPosts: Post[];
}

function SessionBlogComponent({ listPosts }: SessionBlogProps) {
  const [activeCategory, setCategory] = useState<Category>('blog');
  const posts = listPosts;
  const t = useTranslations('Home.sessionBlog');

  const filteredPosts = posts?.filter(post => post.type === activeCategory);

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));

  return (
    <section id="blog" className={styles.sessionBlog}>
      <svg className={styles.editorialLink} viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50h330l45-30h110l45 30h260l45 30h110l45-30h210"/><circle cx="330" cy="50" r="4"/><circle cx="790" cy="50" r="4"/></svg>
      <ContentTag fluid>
        <div className={clsx(styles.content, styles.contentBlog)}>
          <div className={styles.portalMasthead}><span className={styles.liveDot} /> TELTEC DATA <i /> INSIGHTS &amp; NOTÍCIAS</div>
          <div className={styles.titleRow}><div className={styles.paperMark} aria-hidden="true"><i/><i/><i/><b/></div><h2>{t('title')}</h2></div>

          <div className={styles.headerBlog}>
            <p>{t('header.title')}</p>

            <ButtonTag
              label={t('header.button')}
              size="sm"
              variant="secondary"
              path="/blog"
            />
          </div>

          <div className={styles.menuBlog}>
            {listMenuBlog.map((item, index) => (
              <div
                key={index}
                onClick={() => setCategory(item.type as Category)}
                className={clsx(
                  styles.itemMenu,
                  activeCategory === item.type && styles.activeItemMenu
                )}
              >
                {item.icon}
                {item.label}
              </div>
            ))}
          </div>

          <div className={styles.postBlog}>
            {filteredPosts.slice(0, 2).map((post, index) =>
              post.type === 'rich_material' ? (
                <div className={styles.richArticle} key={index}><BlogPostCardRichTag post={post} /></div>
              ) : (
                <Link
                  href={`blog/${post.slugId}`}
                  key={post.id}
                  className={clsx(
                    styles.itemBlog,
                    index % 2 !== 0 &&
                      index !== 0 &&
                      index !== 2 &&
                      styles.itemBlogRaised
                  )}
                >
                  <span>
                    {post.readingTime} {t('postBlog.readingTime')}
                  </span>

                  <div className={styles.articleImage}>
                    <Image
                      alt={post.title}
                      src={post?.image?.formats?.large?.url || post?.image?.url || '/assets/banners/banner-01.webp'}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <b>REPORTAGEM</b>
                  </div>

                  <h3>{post?.title}</h3>
                  <p>{post?.summary}</p>

                  <div className={styles.profileBlog}>
                    {post?.author?.photo && (
                      <Image
                        alt={post.author?.name}
                        src={post?.author?.photo?.url}
                        width={56}
                        height={56}
                        className={styles.imgProfileBlog}
                      />
                    )}
                    <div className={styles.profileInfo}>
                      <strong>{post.author?.name}</strong>
                      <p>{formatDate(post.publishedAt)}</p>
                    </div>
                  </div>
                </Link>
              )
            )}
          </div>

          <ButtonTag
            label={t('button')}
            size="lg"
            variant="secondary"
            className={styles.btnMobile}
            path="/blog"
          />
        </div>
      </ContentTag>
    </section>
  );
}

export default SessionBlogComponent;
