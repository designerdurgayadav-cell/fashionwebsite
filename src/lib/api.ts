import { getAllPosts, getFeaturedPosts, getPostsByCategory, getPostsByTag, getPostsByAuthor } from './posts';
import { getAllAuthors, getAuthorMap } from './authors';
import { getAllCategories, getAllTags, getCategoriesWithPostCount, getTagsWithPostCount } from './taxonomy';
import { Post, Author, Category, Tag } from '@/types/post';

export interface BlogPostData {
  posts: Post[];
  featured: Post[];
  categories: (Category & { postCount: number })[];
  tags: Tag[];
  authors: Author[];
  lastUpdated: string;
}

export interface CategoryData {
  category: Category;
  posts: Post[];
  relatedCategories: Category[];
}

export interface TagData {
  tag: Tag;
  posts: Post[];
  relatedTags: Tag[];
}

export interface AuthorData {
  author: Author;
  posts: Post[];
  relatedAuthors: Author[];
}

export interface SearchData {
  posts: Post[];
  categories: Category[];
  tags: Tag[];
  authors: Author[];
}

// Generate complete blog data for client-side filtering and search
export function generateBlogData(): BlogPostData {
  const posts = getAllPosts();
  const featured = getFeaturedPosts(5);
  const categories = getCategoriesWithPostCount();
  const tags = getTagsWithPostCount();
  const authors = getAllAuthors();

  return {
    posts,
    featured,
    categories,
    tags,
    authors,
    lastUpdated: new Date().toISOString(),
  };
}

// Generate category-specific data
export function generateCategoryData(categorySlug: string): CategoryData | null {
  const category = getAllCategories().find((cat) => cat.slug === categorySlug);
  if (!category) return null;

  const posts = getPostsByCategory(category.name);
  const allCategories = getAllCategories();
  const relatedCategories = allCategories
    .filter((cat) => cat.id !== category.id)
    .slice(0, 3); // Get 3 related categories

  return {
    category,
    posts,
    relatedCategories,
  };
}

// Generate tag-specific data
export function generateTagData(tagSlug: string): TagData | null {
  const tag = getAllTags().find((t) => t.slug === tagSlug);
  if (!tag) return null;

  const posts = getPostsByTag(tag.name);
  const allTags = getAllTags();
  const relatedTags = allTags
    .filter((t) => t.slug !== tag.slug)
    .slice(0, 5); // Get 5 related tags

  return {
    tag,
    posts,
    relatedTags,
  };
}

// Generate author-specific data
export function generateAuthorData(authorName: string): AuthorData | null {
  const author = getAllAuthors().find((auth) => auth.name === authorName);
  if (!author) return null;

  const posts = getPostsByAuthor(author.name);
  const allAuthors = getAllAuthors();
  const relatedAuthors = allAuthors
    .filter((auth) => auth.id !== author.id)
    .slice(0, 3); // Get 3 related authors

  return {
    author,
    posts,
    relatedAuthors,
  };
}

// Generate search index data
export function generateSearchData(): SearchData {
  return {
    posts: getAllPosts(),
    categories: getAllCategories(),
    tags: getAllTags(),
    authors: getAllAuthors(),
  };
}

// Generate sitemap data
export function generateSitemapData(): {
  posts: { slug: string; lastModified: string }[];
  categories: { slug: string }[];
  tags: { slug: string }[];
  authors: { name: string }[];
} {
  const posts = getAllPosts().map((post) => ({
    slug: post.slug,
    lastModified: post.date,
  }));

  const categories = getAllCategories().map((cat) => ({
    slug: cat.slug,
  }));

  const tags = getAllTags().map((tag) => ({
    slug: tag.slug,
  }));

  const authors = getAllAuthors().map((author) => ({
    name: author.name.toLowerCase().replace(/\s+/g, '-'),
  }));

  return {
    posts,
    categories,
    tags,
    authors,
  };
}

// Generate RSS feed data
export function generateRSSData(): {
  title: string;
  description: string;
  link: string;
  lastBuildDate: string;
  posts: {
    title: string;
    description: string;
    link: string;
    pubDate: string;
    author: string;
    category: string;
  }[];
} {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local';
  const posts = getAllPosts().slice(0, 20); // Latest 20 posts

  return {
    title: 'Fashion Blog',
    description: 'Latest fashion trends, styling tips, and designer insights',
    link: baseUrl,
    lastBuildDate: new Date().toISOString(),
    posts: posts.map((post) => ({
      title: post.title,
      description: post.excerpt,
      link: `${baseUrl}/blog/${post.slug}`,
      pubDate: new Date(post.date).toISOString(),
      author: post.author,
      category: post.category,
    })),
  };
}

// Utility to serialize data for static generation
export function serializeForStatic(data: any): string {
  return JSON.stringify(data, null, 2);
}

// Generate all static data files
export function generateAllStaticData() {
  return {
    blogData: generateBlogData(),
    searchData: generateSearchData(),
    sitemapData: generateSitemapData(),
    rssData: generateRSSData(),
  };
}