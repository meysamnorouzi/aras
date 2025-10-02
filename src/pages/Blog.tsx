import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, User, Clock, Eye, Tag } from 'lucide-react'

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Glass Architecture: Trends for 2024',
      excerpt: 'Discover the latest trends in glass architecture and how modern glass fittings are shaping the future of building design.',
      author: 'Comma System Team',
      date: 'January 15, 2024',
      readTime: '5 min read',
      category: 'Architecture',
      image: '/images/IMG-20250809-WA0001.jpg',
      views: 1240
    },
    {
      id: 2,
      title: 'Sound Reduction in Glass Partitions: A Complete Guide',
      excerpt: 'Learn about the science behind sound reduction in glass partitions and how to achieve optimal acoustic performance.',
      author: 'Technical Team',
      date: 'January 10, 2024',
      readTime: '8 min read',
      category: 'Technical',
      image: '/images/IMG-20250809-WA0002.jpg',
      views: 890
    },
    {
      id: 3,
      title: 'Custom Glass Solutions for Modern Office Spaces',
      excerpt: 'Explore how custom glass fittings can transform office environments and enhance productivity and aesthetics.',
      author: 'Design Team',
      date: 'January 5, 2024',
      readTime: '6 min read',
      category: 'Design',
      image: '/images/IMG-20250809-WA0003.jpg',
      views: 1560
    },
    {
      id: 4,
      title: 'Installation Best Practices for Glass Railings',
      excerpt: 'Essential guidelines for proper installation of glass railings to ensure safety and longevity.',
      author: 'Installation Team',
      date: 'December 28, 2023',
      readTime: '7 min read',
      category: 'Installation',
      image: '/images/IMG-20250809-WA0004.jpg',
      views: 720
    },
    {
      id: 5,
      title: 'Energy Efficiency in Glass Facades',
      excerpt: 'How modern glass facade systems contribute to energy efficiency and sustainable building design.',
      author: 'Sustainability Team',
      date: 'December 20, 2023',
      readTime: '9 min read',
      category: 'Sustainability',
      image: '/images/IMG-20250809-WA0005.jpg',
      views: 980
    },
    {
      id: 6,
      title: 'Maintenance Tips for Glass Fittings',
      excerpt: 'Essential maintenance practices to keep your glass fittings looking pristine and functioning perfectly.',
      author: 'Maintenance Team',
      date: 'December 15, 2023',
      readTime: '4 min read',
      category: 'Maintenance',
      image: '/images/IMG-20250809-WA0001.jpg',
      views: 650
    }
  ]

  const categories = [
    { name: 'All Posts', count: blogPosts.length, active: true },
    { name: 'Architecture', count: 1, active: false },
    { name: 'Technical', count: 1, active: false },
    { name: 'Design', count: 1, active: false },
    { name: 'Installation', count: 1, active: false },
    { name: 'Sustainability', count: 1, active: false },
    { name: 'Maintenance', count: 1, active: false }
  ]

  const featuredPost = blogPosts[0]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Latest
            <span className="text-yellow-500"> Insights</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest trends, technical insights, and industry knowledge in glass architecture and fittings.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Article
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most popular and insightful article of the month
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="lg:grid lg:grid-cols-2 gap-0">
              <div className="relative overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-64 lg:h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    FEATURED
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {featuredPost.category}
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    {featuredPost.date}
                  </div>
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {featuredPost.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center text-gray-500 text-sm">
                    <User className="h-4 w-4 mr-2" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="h-4 w-4 mr-2" />
                    {featuredPost.readTime}
                  </div>
                </div>
                
                <Link 
                  to={`/blog/${featuredPost.id}`}
                  className="inline-flex items-center bg-black hover:bg-gray-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
                >
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                  category.active
                    ? 'bg-yellow-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-200 hover:shadow-md'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <article 
                key={post.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center text-gray-500 text-xs">
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center text-gray-500 text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-gray-500 text-sm">
                      <User className="h-4 w-4 mr-2" />
                      {post.author}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Eye className="h-4 w-4 mr-2" />
                      {post.views}
                    </div>
                  </div>
                  
                  <Link 
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors group-hover:translate-x-1"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-500 to-yellow-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-yellow-100 mb-8 leading-relaxed">
            Subscribe to our newsletter to receive the latest articles, industry insights, and product updates directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-yellow-500 text-gray-900 placeholder-gray-500"
            />
            <button className="bg-white text-yellow-600 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:ring-4 focus:ring-white focus:ring-offset-2 focus:ring-offset-yellow-500">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Learn More?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Explore our comprehensive resources and discover how our expertise can help with your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/products"
              className="bg-yellow-500 hover:bg-yellow-400 text-white font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg inline-flex items-center justify-center group"
            >
              Explore Products
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/contact"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:-translate-y-1 text-lg"
            >
              Contact Our Experts
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
