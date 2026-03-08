import Head from 'next/head';
import Link from 'next/link';
import { getPostBySlug, getAllPosts } from '@/lib/posts';
import { getAuthorById } from '@/lib/authors';
import { generatePostDetailSEOMetaTags, generateNewsArticleSchema } from '@/lib/seo';
import { Post } from '@/types/post';

interface PostDetailProps {
  post: Post;
  author: any;
  relatedPosts: Post[];
}

export default function PostDetail({ post, author, relatedPosts }: PostDetailProps) {
  const seoTags = generatePostDetailSEOMetaTags(post);
  const schema = generateNewsArticleSchema(post, author);

  return (
    <>
      <Head>
        <title>{seoTags.title}</title>
        <meta name="description" content={seoTags.description} />
        <meta name="keywords" content={seoTags.keywords} />
        <meta name="author" content={post.author} />
        <link rel="canonical" href={seoTags.canonical} />

        {/* Open Graph */}
        <meta property="og:title" content={seoTags.openGraph['og:title']} />
        <meta property="og:description" content={seoTags.openGraph['og:description']} />
        <meta property="og:image" content={seoTags.openGraph['og:image']} />
        <meta property="og:url" content={seoTags.openGraph['og:url']} />
        <meta property="og:type" content={seoTags.openGraph['og:type']} />
        <meta property="og:site_name" content={seoTags.openGraph['og:site_name']} />
        <meta property="article:published_time" content={seoTags.openGraph['article:published_time']} />
        <meta property="article:author" content={seoTags.openGraph['article:author']} />
        <meta property="article:section" content={seoTags.openGraph['article:section']} />

        {/* Twitter Card */}
        <meta name="twitter:card" content={seoTags.twitter['twitter:card']} />
        <meta name="twitter:title" content={seoTags.twitter['twitter:title']} />
        <meta name="twitter:description" content={seoTags.twitter['twitter:description']} />
        <meta name="twitter:image" content={seoTags.twitter['twitter:image']} />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema)
          }}
        />
      </Head>

      <div id="main-content">
        {/* Breadcrumb */}
        <nav className="bg-gray-50 py-4">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-primary">Home</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/blog" className="hover:text-primary">Blog</Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">{post.title}</li>
            </ol>
          </div>
        </nav>

        {/* Article */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                {post.category}
              </span>
              <span className="mx-3">•</span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
              <span className="mx-3">•</span>
              <span>By {post.author}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            {/* Featured Image */}
            {post.featured_image && (
              <div className="mb-8">
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Bio */}
          {author && (
            <div className="bg-gray-50 rounded-lg p-6 mb-12">
              <div className="flex items-start gap-4">
                {author.avatar && (
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                )}
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    About {author.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{author.bio}</p>
                  {author.social && (
                    <div className="flex gap-4">
                      {author.social.twitter && (
                        <a
                          href={`https://twitter.com/${author.social.twitter}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-primary"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                          </svg>
                        </a>
                      )}
                      {author.social.instagram && (
                        <a
                          href={`https://instagram.com/${author.social.instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-primary"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12.017 0C8.396 0 7.996.014 6.79.067 5.59.12 4.694.265 3.94.497c-.79.236-1.46.547-2.124.998C.84 1.946.547 2.61.3 3.4c-.232.754-.377 1.65-.43 2.85C-.014 7.996 0 8.396 0 12.017s-.014 4.021-.067 5.227c-.053 1.2-.198 2.096-.43 2.85-.247.79-.54 1.464-.998 2.124-.558.664-.869 1.334-1.105 2.124-.232.754-.377 1.65-.43 2.85-.053 1.206-.067 1.606-.067 5.227s.014 4.021.067 5.227c.053 1.2.198 2.096.43 2.85.236.79.547 1.464.998 2.124.664.558 1.334.869 2.124 1.105.754.232 1.65.377 2.85.43 1.206.053 1.606.067 5.227.067s4.021-.014 5.227-.067c1.2-.053 2.096-.198 2.85-.43.79-.236 1.464-.547 2.124-.998.558-.664.869-1.334 1.105-2.124.232-.754.377-1.65.43-2.85.053-1.206.067-1.606.067-5.227s-.014-4.021-.067-5.227c-.053-1.2-.198-2.096-.43-2.85-.236-.79-.547-1.464-.998-2.124-.664-.558-1.334-.869-2.124-1.105-.754-.232-1.65-.377-2.85-.43-1.206-.053-1.606-.067-5.227-.067zM12.017 5.838c3.403 0 6.046 2.643 6.046 6.046s-2.643 6.046-6.046 6.046-6.046-2.643-6.046-6.046 2.643-6.046 6.046-6.046zm0 9.982c2.168 0 3.924-1.756 3.924-3.924s-1.756-3.924-3.924-3.924-3.924 1.756-3.924 3.924 1.756 3.924 3.924 3.924zm6.406-11.846c-.796 0-1.44.644-1.44 1.44s.644 1.44 1.44 1.44 1.44-.644 1.44-1.44-.644-1.44-1.44-1.44z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Social Share */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this post</h3>
            <div className="flex gap-4">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(seoTags.canonical)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
                Twitter
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(seoTags.canonical)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-800 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(seoTags.canonical)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Posts</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <article key={relatedPost.slug} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                      <img
                        src={relatedPost.featured_image || '/images/placeholder.webp'}
                        alt={relatedPost.title}
                        className="w-full h-32 object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        <Link href={`/blog/${relatedPost.slug}`} className="hover:text-primary">
                          {relatedPost.title}
                        </Link>
                      </h4>
                      <p className="text-sm text-gray-600">{relatedPost.excerpt}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex justify-between items-center pt-8 border-t border-gray-200">
            <Link
              href="/blog"
              className="text-primary hover:text-primary-600 font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>
            <Link
              href="/"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Home
            </Link>
          </nav>
        </article>
      </div>
    </>
  );
}

export async function getStaticPaths() {
  const posts = getAllPosts();
  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  const author = getAuthorById(post.author_id || post.author);

  // Get related posts (same category, excluding current post)
  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
      author,
      relatedPosts,
    },
  };
}