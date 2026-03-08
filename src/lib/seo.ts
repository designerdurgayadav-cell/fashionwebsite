import { Post, Author } from '@/types/post';
import { getAuthorByName } from './authors';

export interface NewsArticleSchema {
  '@context': string;
  '@type': string;
  headline: string;
  image: string[];
  datePublished: string;
  dateModified: string;
  author: {
    '@type': string;
    name: string;
    url?: string;
  }[];
  publisher: {
    '@type': string;
    name: string;
    logo: {
      '@type': string;
      url: string;
    };
  };
  description: string;
  mainEntityOfPage: {
    '@type': string;
    '@id': string;
  };
  articleSection: string;
  keywords: string[];
}

export interface OpenGraphTags {
  'og:title': string;
  'og:description': string;
  'og:image': string;
  'og:url': string;
  'og:type': string;
  'og:site_name': string;
  'article:published_time'?: string;
  'article:modified_time'?: string;
  'article:author'?: string;
  'article:section'?: string;
  'article:tag'?: string[];
}

export interface TwitterCardTags {
  'twitter:card': string;
  'twitter:title': string;
  'twitter:description': string;
  'twitter:image': string;
  'twitter:site'?: string;
  'twitter:creator'?: string;
}

export function generateNewsArticleSchema(post: Post): NewsArticleSchema {
  const author = getAuthorByName(post.author);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local';

  const schema: NewsArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    image: [post.featured_image ? `${baseUrl}${post.featured_image}` : ''],
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: [{
      '@type': 'Person',
      name: post.author,
      url: author?.social_handles?.twitter ? `https://twitter.com/${author.social_handles.twitter.replace('@', '')}` : undefined,
    }],
    publisher: {
      '@type': 'Organization',
      name: 'Fashion Blog',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/images/logo.webp`,
      },
    },
    description: post.meta_description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${post.slug}`,
    },
    articleSection: post.category,
    keywords: post.keywords,
  };

  return schema;
}

export function generateOpenGraphTags(post: Post): OpenGraphTags {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local';
  const author = getAuthorByName(post.author);

  const tags: OpenGraphTags = {
    'og:title': post.title,
    'og:description': post.meta_description,
    'og:image': post.featured_image ? `${baseUrl}${post.featured_image}` : `${baseUrl}/images/default-og.webp`,
    'og:url': `${baseUrl}/blog/${post.slug}`,
    'og:type': 'article',
    'og:site_name': 'Fashion Blog',
    'article:published_time': new Date(post.date).toISOString(),
    'article:modified_time': new Date(post.date).toISOString(),
    'article:author': post.author,
    'article:section': post.category,
    'article:tag': post.tags,
  };

  return tags;
}

export function generateTwitterCardTags(post: Post): TwitterCardTags {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local';
  const author = getAuthorByName(post.author);

  const tags: TwitterCardTags = {
    'twitter:card': 'summary_large_image',
    'twitter:title': post.title,
    'twitter:description': post.meta_description,
    'twitter:image': post.featured_image ? `${baseUrl}${post.featured_image}` : `${baseUrl}/images/default-twitter.webp`,
    'twitter:site': '@fashionblog',
    'twitter:creator': author?.social_handles?.twitter || '@fashionblog',
  };

  return tags;
}

export function generateSEOMetaTags(post: Post) {
  return {
    title: post.title,
    description: post.meta_description,
    keywords: post.keywords.join(', '),
    canonical: `/blog/${post.slug}`,
    openGraph: generateOpenGraphTags(post),
    twitter: generateTwitterCardTags(post),
    jsonLd: generateNewsArticleSchema(post),
  };
}

export function generateHomepageSEOMetaTags() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local';

  const openGraph: OpenGraphTags = {
    'og:title': 'Fashion Blog - Latest Fashion Trends and Style Tips',
    'og:description': 'Discover the latest fashion trends, styling tips, designer profiles, and sustainable fashion insights on our comprehensive fashion blog.',
    'og:image': `${baseUrl}/images/homepage-og.webp`,
    'og:url': baseUrl,
    'og:type': 'website',
    'og:site_name': 'Fashion Blog',
  };

  const twitter: TwitterCardTags = {
    'twitter:card': 'summary_large_image',
    'twitter:title': 'Fashion Blog - Latest Fashion Trends and Style Tips',
    'twitter:description': 'Discover the latest fashion trends, styling tips, designer profiles, and sustainable fashion insights on our comprehensive fashion blog.',
    'twitter:image': `${baseUrl}/images/homepage-twitter.webp`,
    'twitter:site': '@fashionblog',
  };

  return {
    title: 'Fashion Blog - Latest Fashion Trends and Style Tips',
    description: 'Discover the latest fashion trends, styling tips, designer profiles, and sustainable fashion insights on our comprehensive fashion blog.',
    keywords: 'fashion blog, fashion trends, styling tips, designer fashion, sustainable fashion',
    canonical: '/',
    openGraph,
    twitter,
  };
}