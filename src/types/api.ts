// API response types

export interface PostResponse {
  posts: BlogPostData[];
  total: number;
  category?: string;
  tags?: string[];
}

export interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featured_image: string;
  author: AuthorData;
  category: string;
  tags: string[];
  date: string;
  readingTime?: number;
}

export interface AuthorData {
  id: string;
  name: string;
  bio: string;
  profile_image?: string;
  social_handles?: SocialHandles;
}

export interface SocialHandles {
  twitter?: string;
  instagram?: string;
  facebook?: string;
  pinterest?: string;
}

export interface CategoriesResponse {
  categories: CategoryData[];
}

export interface CategoryData {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface TagsResponse {
  tags: TagData[];
}

export interface TagData {
  id: string;
  name: string;
  slug: string;
  count?: number;
}
