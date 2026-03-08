import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { getAllPosts, getPostsByCategory, getPostsByTag } from '@/lib/posts';
import { getAllCategories, getAllTags } from '@/lib/taxonomy';
import { generateBlogIndexSEOMetaTags } from '@/lib/seo';
import { Post, Category, Tag } from '@/types/post';

interface BlogIndexProps {
  posts: Post[];
  categories: Category[];
  tags: Tag[];
}

export default function BlogIndex({ posts, categories, tags }: BlogIndexProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const seoTags = generateBlogIndexSEOMetaTags();

  // Filter posts based on selections
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    const matchesTag = !selectedTag || post.tags?.includes(selectedTag);
    const matchesSearch = !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.keywords?.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesTag && matchesSearch;
  });

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedTag('');
    setSearchQuery('');
  };

  return (
    <>
      <Head>
        <title>{seoTags.title}</title>
        <meta name="description" content={seoTags.description} />
        <meta name="keywords" content={seoTags.keywords} />
        <link rel="canonical" href={seoTags.canonical} />

        {/* Open Graph */}
        <meta property="og:title" content={seoTags.openGraph['og:title']} />
        <meta property="og:description" content={seoTags.openGraph['og:description']} />
        <meta property="og:image" content={seoTags.openGraph['og:image']} />
        <meta property="og:url" content={seoTags.openGraph['og:url']} />
        <meta property="og:type" content={seoTags.openGraph['og:type']} />
        <meta property="og:site_name" content={seoTags.openGraph['og:site_name']} />

        {/* Twitter Card */}
        <meta name="twitter:card" content={seoTags.twitter['twitter:card']} />
        <meta name="twitter:title" content={seoTags.twitter['twitter:title']} />
        <meta name="twitter:description" content={seoTags.twitter['twitter:description']} />
        <meta name="twitter:image" content={seoTags.twitter['twitter:image']} />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Blog',
              name: 'Fashion Blog Posts',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local',
              description: seoTags.description,
              blogPost: posts.slice(0, 10).map(post => ({
                '@type': 'BlogPosting',
                headline: post.title,
                url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local'}/blog/${post.slug}`,
                datePublished: post.date,
                author: {
                  '@type': 'Person',
                  name: post.author
                }
              }))
            })
          }}
        />
      </Head>

      <div id="main-content">
        {/* Header */}
        <section className="bg-gradient-to-r from-primary-50 to-accent-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Fashion Blog Posts
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Explore our collection of fashion articles, styling guides, and industry insights.
              </p>

              {/* Search Bar */}
              <div className="max-w-md mx-auto mb-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-1/4">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

                {/* Clear Filters */}
                {(selectedCategory || selectedTag || searchQuery) && (
                  <button
                    onClick={clearFilters}
                    className="text-primary hover:text-primary-600 text-sm font-medium mb-4"
                  >
                    Clear all filters
                  </button>
                )}

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category.slug} className="flex items-center">
                        <input
                          type="radio"
                          name="category"
                          value={category.slug}
                          checked={selectedCategory === category.slug}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="ml-2 text-sm text-gray-700">{category.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {tags.slice(0, 10).map((tag) => (
                      <button
                        key={tag.slug}
                        onClick={() => setSelectedTag(selectedTag === tag.slug ? '' : tag.slug)}
                        className={`px-3 py-1 text-xs rounded-full ${
                          selectedTag === tag.slug
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {tag.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Post Count */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Showing {filteredPosts.length} of {posts.length} posts
                  </p>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="lg:w-3/4">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts found</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your search or filters.</p>
                  <button
                    onClick={clearFilters}
                    className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredPosts.map((post) => (
                    <article key={post.slug} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                        <img
                          src={post.featured_image || '/images/placeholder.webp'}
                          alt={post.title}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center text-sm text-gray-500 mb-2">
                          <span className="bg-primary text-white px-2 py-1 rounded text-xs font-medium">
                            {post.category}
                          </span>
                          <span className="mx-2">•</span>
                          <time dateTime={post.date}>
                            {new Date(post.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </time>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600 mb-4">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">By {post.author}</span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="text-primary hover:text-primary-600 font-medium"
                          >
                            Read more →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const tags = getAllTags();

  return {
    props: {
      posts,
      categories,
      tags,
    },
  };
}