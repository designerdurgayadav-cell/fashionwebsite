import Head from 'next/head';
import Link from 'next/link';
import { getAllCategories } from '@/lib/taxonomy';
import { generateCategoriesIndexSEOMetaTags } from '@/lib/seo';
import { Category } from '@/types/post';

interface CategoriesIndexProps {
  categories: Category[];
}

export default function CategoriesIndex({ categories }: CategoriesIndexProps) {
  const seoTags = generateCategoriesIndexSEOMetaTags();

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
        <section className="bg-gradient-to-r from-primary-50 to-accent-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Fashion Categories
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our fashion content organized by categories. Find articles that match your interests.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}`}
                  className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div
                    className="h-48 flex items-center justify-center text-white text-6xl"
                    style={{ backgroundColor: category.color }}
                  >
                    {category.icon === 'sparkles' && '✨'}
                    {category.icon === 'palette' && '🎨'}
                    {category.icon === 'briefcase' && '💼'}
                    {category.icon === 'book-open' && '📖'}
                    {category.icon === 'camera' && '📷'}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {category.postCount || 0} posts
                      </span>
                      <span className="text-primary group-hover:text-primary-600 font-medium">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gray-900 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Can't find what you're looking for?</h2>
            <p className="text-gray-300 mb-8">
              Browse all our posts or search for specific topics and keywords.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/blog"
                className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
              >
                Browse All Posts
              </Link>
              <Link
                href="/"
                className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const categories = getAllCategories();

  return {
    props: {
      categories,
    },
  };
}