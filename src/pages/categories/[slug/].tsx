import Head from 'next/head';
import Link from 'next/link';
import { getCategoryBySlug, getAllCategories } from '@/lib/taxonomy';
import { getPostsByCategory } from '@/lib/posts';
import { generateCategoryDetailSEOMetaTags } from '@/lib/seo';
import { Category, Post } from '@/types/post';

interface CategoryDetailProps {
  category: Category;
  posts: Post[];
}

export default function CategoryDetail({ category, posts }: CategoryDetailProps) {
  const seoTags = generateCategoryDetailSEOMetaTags(category, posts.length);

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
      </Head>

      <div id="main-content">
        {/* Header */}
        <section
          className="py-16 text-white"
          style={{ backgroundColor: category.color }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="text-6xl mb-6">
                {category.icon === 'sparkles' && '✨'}
                {category.icon === 'palette' && '🎨'}
                {category.icon === 'briefcase' && '💼'}
                {category.icon === 'book-open' && '📖'}
                {category.icon === 'camera' && '📷'}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                {category.name}
              </h1>
              <p className="text-xl opacity-90 max-w-2xl mx-auto mb-6">
                {category.description}
              </p>
              <p className="text-lg">
                {posts.length} {posts.length === 1 ? 'post' : 'posts'} in this category
              </p>
            </div>
          </div>
        </section>

        {/* Breadcrumb */}
        <nav className="bg-gray-50 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-primary">Home</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/categories" className="hover:text-primary">Categories</Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">{category.name}</li>
            </ol>
          </div>
        </nav>

        {/* Posts */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {posts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts yet</h3>
                <p className="text-gray-600 mb-4">
                  There are no posts in the {category.name} category yet.
                </p>
                <Link
                  href="/blog"
                  className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                >
                  Browse All Posts
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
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
          </div>
        </section>

        {/* Related Categories */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Other Categories</h2>
              <p className="text-gray-600">Discover more fashion topics and trends</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {getAllCategories()
                .filter((cat) => cat.slug !== category.slug)
                .slice(0, 4)
                .map((otherCategory) => (
                  <Link
                    key={otherCategory.slug}
                    href={`/categories/${otherCategory.slug}`}
                    className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
                  >
                    <div
                      className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl"
                      style={{ backgroundColor: otherCategory.color }}
                    >
                      {otherCategory.icon === 'sparkles' && '✨'}
                      {otherCategory.icon === 'palette' && '🎨'}
                      {otherCategory.icon === 'briefcase' && '💼'}
                      {otherCategory.icon === 'book-open' && '📖'}
                      {otherCategory.icon === 'camera' && '📷'}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{otherCategory.name}</h3>
                    <p className="text-sm text-gray-600">{otherCategory.description}</p>
                  </Link>
                ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/categories"
                className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
              >
                View All Categories
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export async function getStaticPaths() {
  const categories = getAllCategories();
  const paths = categories.map((category) => ({
    params: { slug: category.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  const posts = getPostsByCategory(params.slug);

  if (!category) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      category,
      posts,
    },
  };
}