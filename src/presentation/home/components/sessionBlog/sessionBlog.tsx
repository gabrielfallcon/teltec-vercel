'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import { FaPerson, FaTrophy, FaFolder } from 'react-icons/fa6';

import { ButtonTag, ContentTag } from '@/components';
import { Category, MenuBlogProps, Post } from '@/interfaces/post';
import { fetchPosts } from '@/services/strapi';

import styles from './sessionBlog.module.scss';
import Link from 'next/link';
import { BlogPostCardRichTag } from '@/presentation/blog/components';

const listMenuBlog: MenuBlogProps[] = [
  { icon: <FaPerson />, label: 'Blog', type: 'blog' },
  { icon: <FaTrophy />, label: 'Cases', type: 'case' },
  { icon: <FaFolder />, label: 'Materiais ricos', type: 'rich_material' },
];

function SessionBlogComponent() {
  const [activeCategory, setCategory] = useState<Category>('blog');
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const loadPosts = async () => {
      const allPosts = await fetchPosts();
      setPosts(allPosts);
    };

    loadPosts();
  }, []);

  const filteredPosts = posts?.filter(post => post.type === activeCategory);

  return (
    <section id="blog" className={styles.sessionBlog}>
      <ContentTag>
        <div className={clsx(styles.content, styles.contentBlog)}>
          <h2>Últimas publicações</h2>

          <div className={styles.headerBlog}>
            <p>
              Fique por dentro de tudo que acontece no mercado de Soluções em TI
            </p>

            <ButtonTag
              label="Ver todas"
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
                <BlogPostCardRichTag key={index} post={post} />
              ) : (
                <Link
                  href={`blog/${post.documentId}`}
                  key={post.id}
                  className={clsx(
                    styles.itemBlog,
                    index % 2 !== 0 &&
                      index !== 0 &&
                      index !== 2 &&
                      styles.itemBlogRaised
                  )}
                >
                  <span>{post.readingTime} minutos de leitura</span>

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
                      <p>
                        {new Date(post.publishedAt).toLocaleDateString(
                          'pt-BR',
                          {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric',
                          }
                        )}
                      </p>
                    </div>
                  </div>
                </Link>
              )
            )}
          </div>

          <ButtonTag
            label="Ver todas"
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
