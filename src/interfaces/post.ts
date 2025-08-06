import { ReactNode } from 'react';
import { Topic } from './topic';

export interface ImageFormats {
  thumbnail?: {
    url: string;
  };
  large?: {
    url: string;
  };
  small?: {
    url: string;
  };
}

export interface AuthorPhoto {
  url: string;
  formats?: ImageFormats;
}

export interface Author {
  id: number;
  name: string;
  photo: AuthorPhoto;
}

export interface Post {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  summary: string;
  readingTime: number;
  type: 'blog' | 'case' | 'rich_material';
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  author: Author;
  image: {
    formats: ImageFormats;
  };
  imageMobile: {
    formats: ImageFormats;
  };
  subtitle01: string;
  subtitle02: string;
  subtitle03: string;
  description01: string;
  description02: string;
  description03: string;
  topic: Topic;
}
export type Category = 'blog' | 'case' | 'rich_material ';
export type Label = 'Blog' | 'Cases' | 'Materiais ricos';

export interface MenuBlogProps {
  icon: ReactNode;
  label: Label;
  type: Category;
}
