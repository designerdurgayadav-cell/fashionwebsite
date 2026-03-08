import fs from 'fs';
import path from 'path';
import { Category, Tag } from '@/types/post';
import { getAllPosts } from './posts';

const categoriesFilePath = path.join(process.cwd(), 'data/categories.json');

let categoriesCache: Category[] | null = null;
let tagsCache: Tag[] | null = null;

export function getAllCategories(): Category[] {
  if (categoriesCache) {
    return categoriesCache;
  }

  try {
    const fileContents = fs.readFileSync(categoriesFilePath, 'utf8');
    categoriesCache = JSON.parse(fileContents);
    return categoriesCache;
  } catch (error) {
    console.error('Error reading categories data:', error);
    return [];
  }
}

export function getCategoryById(id: string): Category | null {
  const categories = getAllCategories();
  return categories.find((category) => category.id === id) || null;
}

export function getCategoryBySlug(slug: string): Category | null {
  const categories = getAllCategories();
  return categories.find((category) => category.slug === slug) || null;
}

export function getCategoryByName(name: string): Category | null {
  const categories = getAllCategories();
  return categories.find((category) => category.name === name) || null;
}

export function getAllTags(): Tag[] {
  if (tagsCache) {
    return tagsCache;
  }

  const posts = getAllPosts();
  const tagMap = new Map<string, number>();

  // Count tag occurrences across all posts
  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });

  // Convert to Tag array
  tagsCache = Array.from(tagMap.entries()).map(([name, count]) => ({
    name,
    slug: name.toLowerCase().replace(/\s+/g, '-'),
    count,
  }));

  return tagsCache;
}

export function getTagBySlug(slug: string): Tag | null {
  const tags = getAllTags();
  return tags.find((tag) => tag.slug === slug) || null;
}

export function getTagByName(name: string): Tag | null {
  const tags = getAllTags();
  return tags.find((tag) => tag.name === name) || null;
}

export function getPopularTags(limit: number = 10): Tag[] {
  const tags = getAllTags();
  return tags
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getCategoriesWithPostCount(): (Category & { postCount: number })[] {
  const categories = getAllCategories();
  const posts = getAllPosts();

  return categories.map((category) => {
    const postCount = posts.filter((post) => post.category === category.name).length;
    return { ...category, postCount };
  });
}

export function getTagsWithPostCount(): Tag[] {
  return getAllTags(); // Already includes count
}

export function getCategoryMap(): Map<string, Category> {
  const categories = getAllCategories();
  const categoryMap = new Map<string, Category>();
  categories.forEach((category) => {
    categoryMap.set(category.name, category);
  });
  return categoryMap;
}

export function getTagMap(): Map<string, Tag> {
  const tags = getAllTags();
  const tagMap = new Map<string, Tag>();
  tags.forEach((tag) => {
    tagMap.set(tag.name, tag);
  });
  return tagMap;
}