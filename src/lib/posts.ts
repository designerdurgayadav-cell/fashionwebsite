import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import { Post, PostMetadata } from '@/types/post';

const postsDirectory = path.join(process.cwd(), 'content/posts');

// Initialize markdown parser with plugins
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
}).use(require('markdown-it-anchor'), {
  permalink: true,
  permalinkClass: 'anchor-link',
  permalinkSymbol: '#',
}).use(require('markdown-it-toc-done-right'), {
  containerClass: 'toc',
  listClass: 'toc-list',
  itemClass: 'toc-item',
  linkClass: 'toc-link',
});

export function getPostSlugs(): string[] {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => fileName.replace(/\.md$/, ''));
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Parse markdown content to HTML
    const contentHtml = md.render(content);

    // Generate excerpt if not provided
    const excerpt = data.excerpt || content.substring(0, 200).replace(/[#*`]/g, '') + '...';

    // Generate meta description if not provided
    const metaDescription = data.meta_description || excerpt;

    const post: Post = {
      slug,
      title: data.title,
      date: data.date,
      author: data.author,
      category: data.category,
      tags: data.tags || [],
      featured_image: data.featured_image,
      excerpt,
      meta_description: metaDescription,
      keywords: data.keywords || [],
      content,
      contentHtml,
      metadata: {
        title: data.title,
        description: metaDescription,
        keywords: data.keywords || [],
        author: data.author,
        publishedTime: data.date,
        modifiedTime: data.date,
        image: data.featured_image,
        url: `/blog/${slug}`,
        type: 'article',
      } as PostMetadata,
    };

    return post;
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error);
    return null;
  }
}

export function getAllPosts(): Post[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export function getPostsByCategory(category: string): Post[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.category === category);
}

export function getPostsByTag(tag: string): Post[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.tags.includes(tag));
}

export function getPostsByAuthor(author: string): Post[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.author === author);
}

export function getFeaturedPosts(limit: number = 5): Post[] {
  const allPosts = getAllPosts();
  return allPosts.slice(0, limit);
}

export function searchPosts(query: string): Post[] {
  const allPosts = getAllPosts();
  const lowercaseQuery = query.toLowerCase();

  return allPosts.filter((post) =>
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.content.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)) ||
    post.category.toLowerCase().includes(lowercaseQuery) ||
    post.author.toLowerCase().includes(lowercaseQuery)
  );
}