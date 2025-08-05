'use client';

import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { FaTrophy, FaFolder } from 'react-icons/fa';
import { FaPerson } from 'react-icons/fa6';

import { BannerStaticTag } from '@/components';
import { BlogPostCardTag } from './components';

import { Category, MenuBlogProps, Post } from '@/interfaces/post';

import styles from './blog.module.scss';
import { FiPlus } from 'react-icons/fi';

interface BlogClientProps {
  posts: Post[];
}

const MENU_ITEMS: MenuBlogProps[] = [
  { icon: <FaPerson />, label: 'Blog', type: 'blog' },
  { icon: <FaTrophy />, label: 'Cases', type: 'case' },
  { icon: <FaFolder />, label: 'Materiais ricos', type: 'rich_material ' },
];

export default function BlogClient({ posts }: BlogClientProps) {
  const [activeCategory, setCategory] = useState<Category>('blog');

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get(
      'tab'
    ) as Category;
    if (tab) setCategory(tab);
  }, []);

  const filteredPosts = posts?.filter(post => post.type === activeCategory);

  return (
    <main>
      <BannerStaticTag backgroundColor="#1947B8" title="Blog" />

      <section>
        <nav className={styles.menuBlog}>
          {MENU_ITEMS.map(({ icon, type, label }) => (
            <button
              key={type}
              onClick={() => setCategory(type as Category)}
              className={clsx(styles.itemMenu, {
                [styles.activeItemMenu]: activeCategory === type,
              })}
            >
              {icon}
              {label}
            </button>
          ))}
        </nav>

        <div className={styles.contentFilter}>
          <div className={styles.itemFilter}>Transformação Na Prática</div>
          <div className={styles.itemFilter}>Teltec Data Explica</div>
          <div className={styles.itemFilter}>VozDoComercial</div>
          <div className={styles.itemFilter}>VozDoComercial</div>
          <div className={styles.itemFilter}>VozDoComercial</div>
          <div className={styles.itemFilter}>
            <FiPlus size={18} color="#13294B" />
            Ver mais
          </div>
        </div>

        <div className={styles.gridPosts}>
          {filteredPosts?.map((post, i) => (
            <BlogPostCardTag key={post.id} post={post} highlight={i === 1} />
          ))}
        </div>
      </section>
    </main>
  );
}
