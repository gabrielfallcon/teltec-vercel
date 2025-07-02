'use client';

import { BannerStaticTag } from '@/components';
import styles from './blog.module.scss';
import { BlogPostCardTag } from './components';
import { posts } from './__mocks__/post.mock';
import { FaTrophy, FaFolder } from 'react-icons/fa';
import { FaPerson } from 'react-icons/fa6';
import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { Category, MenuBlogProps } from '@/types';

function BlogComponent() {
  const [activeCategory, setCategory] = useState<Category>('blog');

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const tab = queryParams.get('tab') as Category;

    if (tab) {
      setCategory(tab);
    }
  }, []);

  const categoryPosts = posts[activeCategory] || [];
  const latestPost = categoryPosts[0] || [];
  const olderPosts = categoryPosts.slice(1) || [];

  const listMenuBlog: MenuBlogProps[] = [
    { icon: <FaPerson />, label: 'blog' },
    { icon: <FaTrophy />, label: 'cases' },
    { icon: <FaFolder />, label: 'materials' },
  ];

  return (
    <main>
      <BannerStaticTag backgroundColor="#1947B8" title="Blog" />
      <section>
        <div className={styles.menuBlog}>
          {listMenuBlog.map((item, index) => (
            <div
              key={index}
              onClick={() => setCategory(item.label as Category)}
              className={clsx(
                styles.itemMenu,
                activeCategory === item.label && styles.activeItemMenu
              )}
            >
              {item.icon}
              {item.label}
            </div>
          ))}
        </div>
        <div className={styles.gridPosts}>
          {olderPosts.slice(0, 3).map(post => (
            <BlogPostCardTag key={post.id} post={post} />
          ))}

          <BlogPostCardTag post={latestPost} highlight />

          {olderPosts.slice(3).map(post => (
            <BlogPostCardTag key={post.id} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default BlogComponent;
