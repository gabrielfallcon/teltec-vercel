'use client';

import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { FaTrophy, FaFolder } from 'react-icons/fa';
import { FaPerson } from 'react-icons/fa6';

import { BannerStaticTag, ButtonTag } from '@/components';
import { BlogPostCardRichTag, BlogPostCardTag } from './components';

import { Category, MenuBlogProps, Post } from '@/interfaces/post';

import styles from './blog.module.scss';
import { FiPlus } from 'react-icons/fi';
import { Topic } from '@/interfaces/topic';
import { fetchTopics } from '@/services/strapi';

interface BlogClientProps {
  posts: Post[];
}

const MENU_ITEMS: MenuBlogProps[] = [
  { icon: <FaPerson />, label: 'Blog', type: 'blog' },
  { icon: <FaTrophy />, label: 'Cases', type: 'case' },
  { icon: <FaFolder />, label: 'Materiais ricos', type: 'rich_material' },
];

export default function BlogClient({ posts }: BlogClientProps) {
  const [activeCategory, setCategory] = useState<Category>('blog');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [allVisible, setVisible] = useState(false);
  const [showAllPosts, setShowAllPosts] = useState(false);

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get(
      'tab'
    ) as Category;
    if (tab) setCategory(tab);

    fetchTopics().then(setTopics);
  }, []);

  const sortedPosts = [...posts].sort((a, b) => {
    return (
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  });

  const filteredPosts = sortedPosts.filter(post => {
    const matchesType = post.type === activeCategory;
    const matchesTopic = post?.topic?.documentId === selectedTopicId;

    if (selectedTopicId === null) return matchesType;

    return matchesType && matchesTopic;
  });

  const topicsMapped = topics.filter((_, index) => {
    if (!allVisible) {
      return index < 3;
    }
    return true;
  });

  const visiblePosts = showAllPosts ? filteredPosts : filteredPosts.slice(0, 6);

  const handleChangeCategory = (type: Category) => {
    setSelectedTopicId(null);
    setCategory(type as Category);
    setShowAllPosts(false);
  };

  const handleLoading = () => {
    if (showAllPosts) {
      setShowAllPosts(false);
    }
    {
      setShowAllPosts(true);
    }
  };
  return (
    <main>
      <BannerStaticTag backgroundColor="#1947B8" title="Blog" />

      <section>
        <nav className={styles.menuBlog}>
          {MENU_ITEMS.map(({ icon, type, label }) => (
            <button
              key={type}
              onClick={() => handleChangeCategory(type)}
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
          {topicsMapped.map(topic => (
            <div
              key={topic.documentId}
              className={clsx(
                styles.itemFilter,
                topic.documentId === selectedTopicId && styles.topicActive
              )}
              onClick={() =>
                setSelectedTopicId(prev =>
                  prev === topic.documentId ? null : topic.documentId
                )
              }
            >
              {topic?.name}
            </div>
          ))}

          <div
            className={styles.itemFilter}
            onClick={() => setVisible(!allVisible)}
          >
            {allVisible ? '- ' : <FiPlus size={18} color="#13294B" />}

            {allVisible ? 'Ver menos' : 'Ver mais'}
          </div>
        </div>

        <div className={styles.gridPosts}>
          {visiblePosts?.map((post, i) =>
            post.type === 'rich_material' ? (
              <BlogPostCardRichTag key={i} post={post} />
            ) : (
              <BlogPostCardTag key={post.id} post={post} highlight={i === 1} />
            )
          )}
        </div>

        {filteredPosts.length > 6 && !showAllPosts && (
          <ButtonTag
            label={showAllPosts ? 'Carregue menos' : 'Carregue mais'}
            size="sm"
            variant="secondary"
            onClick={handleLoading}
          />
        )}
      </section>
    </main>
  );
}
