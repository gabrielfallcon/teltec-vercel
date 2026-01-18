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
  url: string;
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

export interface RichTextMark {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  code?: boolean;
}

export interface RichTextLink {
  type: 'link';
  url: string;
  children: RichTextNode[];
}

export interface ImageRichText {
  url: string;
}

export interface RichTextBlock {
  type: string; // paragraph, heading, list, etc.
  level: number;
  children: RichTextNode[];
  image: ImageRichText;
}

export type RichTextNode = RichTextMark | RichTextLink | RichTextBlock;

export interface Post {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  slugId: string;
  summary: string;
  readingTime: number;
  type: Category;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  author: Author;
  image: {
    formats: ImageFormats;
    url: string;
  };
  imageMobile: {
    formats: ImageFormats;
    url: string;
  };
  content: RichTextBlock[] | string;
  topic: Topic;
  videoUrl: string;
  richMaterialUrl: string;
  metaTitle: string;
  metaDescription: string;
}
export type Category = 'blog' | 'case' | 'rich_material';
export type Label = 'Blog' | 'Cases' | 'Materiais ricos';

export interface MenuBlogProps {
  icon: ReactNode;
  label: Label;
  type: Category;
}
