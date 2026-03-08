import Head from 'next/head';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { getAllCategories } from '@/lib/taxonomy';

export default function Custom404({ recentPosts, categories }) {
  return (
    <>
      <Head>
        <title>Page Not Found - Fashion Blog</title>
        <meta name="description" content="Sorry, the page you're looking for doesn't exist. Browse our latest fashion posts and styling tips instead." />
        <meta name="robots" content="noindex, follow" />
      </Head>

      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold text-gray-900">404</h1>
              <h2 className="mt-2 text-lg font-medium text-gray-600">Page not found</h2>
              <p className="mt-2 text-sm text-gray-500">
                Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or you entered the wrong URL.
              </p>

              <div className="mt-6">
                <Link
                  href="/"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  Go back home
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
          <div className="bg-white shadow sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Here are some suggestions:
              </h3>

              {/* Recent Posts */}
              <div className="mb-6">
                <h4 className="text-md font-medium text-gray-900 mb-3">Recent Posts</h4>
                <ul className="space-y-2">
                  {recentPosts.slice(0, 3).map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-primary hover:text-primary-600 text-sm"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-md font-medium text-gray-900 mb-3">Browse by Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/categories/${category.slug}`}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 hover:bg-primary hover:text-white transition-colors"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Search */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Search Our Site</h4>
                <Link
                  href="/search"
                  className="text-primary hover:text-primary-600 text-sm"
                >
                  Use our search page to find what you're looking for →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const recentPosts = getAllPosts().slice(0, 5);
  const categories = getAllCategories();

  return {
    props: {
      recentPosts,
      categories,
    },
  };
}