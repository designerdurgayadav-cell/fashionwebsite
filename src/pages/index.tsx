import Head from 'next/head';
import Link from 'next/link';
import { getAllPosts, getFeaturedPosts } from '@/lib/posts';
import { getAllCategories } from '@/lib/taxonomy';
import { generateHomepageSEOMetaTags } from '@/lib/seo';
import { Post, Category } from '@/types/post';

interface HomeProps {
  featuredPosts: Post[];
  recentPosts: Post[];
  categories: Category[];
}

export default function Home({ featuredPosts, recentPosts, categories }: HomeProps) {
  const seoTags = generateHomepageSEOMetaTags();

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
              '@type': 'WebSite',
              name: 'Fashion Blog',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local',
              description: seoTags.description,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local'}/search?q={search_term_string}`,
                'query-input': 'required name=search_term_string'
              }
            })
          }}
        />
      </Head>

      <div id="main-content">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-50 to-accent-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Welcome to <span className="text-primary">Fashion Blog</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Discover the latest fashion trends, styling tips, designer profiles, and sustainable fashion insights.
                Your ultimate destination for all things fashion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/blog"
                  className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                >
                  Explore Posts
                </Link>
                <Link
                  href="/categories"
                  className="border border-primary text-primary px-8 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors"
                >
                  Browse Categories
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Posts</h2>
              <p className="text-gray-600">Our most popular and trending fashion articles</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post) => (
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
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-primary hover:text-primary-600 font-medium"
                    >
                      Read more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Categories</h2>
              <p className="text-gray-600">Find fashion content that matches your interests</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}`}
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
                >
                  <div
                    className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl"
                    style={{ backgroundColor: category.color }}
                  >
                    {category.icon === 'sparkles' && '✨'}
                    {category.icon === 'palette' && '🎨'}
                    {category.icon === 'briefcase' && '💼'}
                    {category.icon === 'book-open' && '📖'}
                    {category.icon === 'camera' && '📷'}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Posts */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Posts</h2>
              <p className="text-gray-600">Stay updated with our newest fashion content</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentPosts.slice(0, 6).map((post) => (
                <article key={post.slug} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={post.featured_image || '/images/placeholder.webp'}
                      alt={post.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center text-sm text-gray-500 mb-1">
                      <span className="bg-accent text-white px-2 py-1 rounded text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="mx-2">•</span>
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </time>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 text-sm">{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/blog"
                className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
              >
                View All Posts
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const featuredPosts = getFeaturedPosts(3);
  const recentPosts = getAllPosts();
  const categories = getAllCategories();

  return {
    props: {
      featuredPosts,
      recentPosts,
      categories,
    },
  };
}