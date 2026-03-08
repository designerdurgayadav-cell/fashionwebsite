import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-bold text-primary mb-4 block">
              Fashion Blog
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              Your ultimate destination for fashion trends, styling tips, designer profiles, and sustainable fashion insights.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://twitter.com/fashionblog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Follow us on Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/fashionblog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Follow us on Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C8.396 0 7.996.014 6.79.067 5.59.12 4.694.265 3.94.497c-.79.236-1.46.547-2.124.998C.84 1.946.547 2.61.3 3.4c-.232.754-.377 1.65-.43 2.85C-.014 7.996 0 8.396 0 12.017s-.014 4.021-.067 5.227c-.053 1.2-.198 2.096-.43 2.85-.247.79-.54 1.464-.998 2.124-.558.664-.869 1.334-1.105 2.124-.232.754-.377 1.65-.43 2.85-.053 1.206-.067 1.606-.067 5.227s.014 4.021.067 5.227c.053 1.2.198 2.096.43 2.85.236.79.547 1.464.998 2.124.664.558 1.334.869 2.124 1.105.754.232 1.65.377 2.85.43 1.206.053 1.606.067 5.227.067s4.021-.014 5.227-.067c1.2-.053 2.096-.198 2.85-.43.79-.236 1.464-.547 2.124-.998.558-.664.869-1.334 1.105-2.124.232-.754.377-1.65.43-2.85.053-1.206.067-1.606.067-5.227s-.014-4.021-.067-5.227c-.053-1.2-.198-2.096-.43-2.85-.236-.79-.547-1.464-.998-2.124-.664-.558-1.334-.869-2.124-1.105-.754-.232-1.65-.377-2.85-.43-1.206-.053-1.606-.067-5.227-.067zM12.017 5.838c3.403 0 6.046 2.643 6.046 6.046s-2.643 6.046-6.046 6.046-6.046-2.643-6.046-6.046 2.643-6.046 6.046-6.046zm0 9.982c2.168 0 3.924-1.756 3.924-3.924s-1.756-3.924-3.924-3.924-3.924 1.756-3.924 3.924 1.756 3.924 3.924 3.924zm6.406-11.846c-.796 0-1.44.644-1.44 1.44s.644 1.44 1.44 1.44 1.44-.644 1.44-1.44-.644-1.44-1.44-1.44z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com/fashionblog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Follow us on Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://pinterest.com/fashionblog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Follow us on Pinterest"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.749.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.747-1.378 0 0-.599 2.282-.744 2.84-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.012.017z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                  All Posts
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-white transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/categories/trends" className="text-gray-300 hover:text-white transition-colors">
                  Trends
                </Link>
              </li>
              <li>
                <Link href="/categories/styling" className="text-gray-300 hover:text-white transition-colors">
                  Styling
                </Link>
              </li>
              <li>
                <Link href="/categories/designers" className="text-gray-300 hover:text-white transition-colors">
                  Designers
                </Link>
              </li>
              <li>
                <Link href="/categories/sustainable" className="text-gray-300 hover:text-white transition-colors">
                  Sustainable
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Fashion Blog. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}