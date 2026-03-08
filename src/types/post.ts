// TypeScript types for blog entities

export interface PostMetadata {
  title: string;
  slug: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  featured_image: string;
  excerpt: string;
  meta_description: string;
  keywords?: string;
}

export interface Post extends PostMetadata {
  content: string;
  contentHtml?: string;
}

export interface Author {
  id: string;
  name: string;
  bio: string;
  email?: string;
  profile_image?: string;
  social_handles?: {
    twitter?: string;
    instagram?: string;
    facebook?: string;
    pinterest?: string;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color?: string;
  icon?: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface SocialShare {
  platform: 'twitter' | 'facebook' | 'instagram' | 'pinterest';
  title: string;
  description: string;
  image_url: string;
  post_url: string;
  author_handle?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featured_image: string;
  author: Author;
  category: Category;
  tags: Tag[];
  meta_description: string;
  keywords: string[];
  date: Date;
  readingTime?: number;
  socialShare?: SocialShare;
}
