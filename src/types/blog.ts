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

export interface IBlog {
  posts: Post[];
}
