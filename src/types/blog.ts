import { ReactNode } from 'react';

export interface Author {
  name: string;
  photo: string;
}

export interface Post {
  id: number;
  author: Author;
  publishedAt: string;
  readingTime: string;
  summary: string;
  title: string;
}

export type Category = 'blog' | 'cases' | 'materials';

export interface MenuBlogProps {
  icon: ReactNode;
  label: string;
}
