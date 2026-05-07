'use client';

import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { FaTrophy, FaFolder } from 'react-icons/fa';
import { FaPerson } from 'react-icons/fa6';

import { BannerStaticTag, ButtonTag, InputSearchTag } from '@/components';
import { BlogPostCardRichTag, BlogPostCardTag } from './components';

import { Category, Label, MenuBlogProps, Post } from '@/interfaces/post';

import styles from './blog.module.scss';
import { FiPlus } from 'react-icons/fi';
import { Topic } from '@/interfaces/topic';
import { useTranslations } from 'next-intl';

interface BlogClientProps {
  posts: Post[];
  listTopics: Topic[];
}

export default function BlogClient({ posts, listTopics }: BlogClientProps) {
  const [activeCategory, setCategory] = useState<Category>('blog');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [topics] = useState<Topic[]>(listTopics);
  const [allVisible, setVisible] = useState(false);
  const [showAllPosts, setShowAllPosts] = useState(false);
  const [search, setSearch] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const t = useTranslations('Blog');

  const MENU_ITEMS: MenuBlogProps[] = [
    { icon: <FaPerson />, label: t('blog') as Label, type: 'blog' },
    { icon: <FaTrophy />, label: t('cases') as Label, type: 'case' },
    {
      icon: <FaFolder />,
      label: t('rich_material') as Label,
      type: 'rich_material',
    },
  ];

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get(
      'tab'
    ) as Category;
    if (tab) setCategory(tab);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const sortedPosts = [...posts].sort((a, b) => {
    return (
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  });

  const topicsMapped = topics.filter((_, index) => {
    if (!allVisible) {
      return index < 3;
    }
    return true;
  });

  const filteredPostsBySearch = sortedPosts.filter(post => {
    const matchesType = post.type === activeCategory;
    const matchesTopic = post?.topic?.documentId === selectedTopicId;

    const baseFilter =
      selectedTopicId === null ? matchesType : matchesType && matchesTopic;

    // REGRA DA BUSCA
    if (debouncedSearch.length < 3) return baseFilter;

    const searchLower = debouncedSearch.toLowerCase();

    const matchesSearch =
      post.title?.toLowerCase().includes(searchLower) ||
      post.summary.toLowerCase().includes(searchLower);

    return baseFilter && matchesSearch;
  });

  const visiblePosts = showAllPosts
    ? filteredPostsBySearch
    : filteredPostsBySearch.slice(0, 6);

  const handleChangeCategory = (type: Category) => {
    setSelectedTopicId(null);
    setCategory(type as Category);
    setShowAllPosts(false);
  };

  const handleLoading = () => {
    if (showAllPosts) {
      setShowAllPosts(false);
    } else {
      setShowAllPosts(true);
    }
  };

  return (
    <main>
      <BannerStaticTag backgroundColor="#1947B8" title={t('banner.title')} />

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

        <InputSearchTag
          onChange={setSearch}
          value={search}
          placeholder="Encontre um blog"
        />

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

            {allVisible ? t('hide_topics') : t('show_topics')}
          </div>
        </div>

        <div className={styles.gridPosts}>
          {visiblePosts?.map((post, i) =>
            post.type === 'rich_material' ? (
              <BlogPostCardRichTag
                key={i}
                post={post}
                search={debouncedSearch}
              />
            ) : (
              <BlogPostCardTag
                key={post.id}
                post={post}
                highlight={i === 1}
                search={debouncedSearch}
              />
            )
          )}
        </div>

        <div className={styles.contentBtn}>
          <ButtonTag
            label={showAllPosts ? t('load_less') : t('load_more')}
            size="sm"
            variant="secondary"
            onClick={handleLoading}
          />
        </div>
      </section>
    </main>
  );
}
