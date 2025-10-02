import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Wrench, RefreshCw, Star, Sparkles, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import { SEO } from '../components/SEO'

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      icon: <Building2 className="h-8 w-8 text-yellow-600" />,
      title: 'روغن‌های موتور',
      description: 'تولید و توزیع انواع روغن‌های موتور با کیفیت بالا برای خودروهای مختلف',
      link: '/products'
    },
    {
      icon: <Wrench className="h-8 w-8 text-yellow-600" />,
      title: 'تولید سفارشی',
      description: 'قابلیت تولید محصولات سفارشی بر اساس نیازهای پروژه و ایده‌های طراحان',
      link: '/products'
    },
    {
      icon: <RefreshCw className="h-8 w-8 text-yellow-600" />,
      title: 'پشتیبانی فنی',
      description: 'تیم متخصص فنی و مهندسی برای طراحی و پیاده‌سازی راه‌حل‌های مناسب',
      link: '/products'
    }
  ]

  const featuredProducts = [
    {
      name: 'روغن موتور ATF HC-Synthese',
      price: 'روغن انتقال خودکار با کیفیت بالا',
      image: '/images/IMG-20250809-WA0003.jpg',
      tag: 'جدید',
      rating: 4.8
    },
    {
      name: 'روغن موتور 5W-30',
      price: 'روغن موتور برای تمام فصول',
      image: '/images/IMG-20250809-WA0004.jpg',
      tag: 'محبوب',
      rating: 4.9
    },
    {
      name: 'روغن موتور 10W-40',
      price: 'روغن موتور برای خودروهای سنگین',
      image: '/images/IMG-20250809-WA0005.jpg',
      tag: 'ویژه',
      rating: 4.7
    }
  ]

  return (
    <>
      <SEO 
        title="شرکت پاد راد صنعت موتور ارس - نماینده شرکت ROMELA GMBH GERMANY 🇩🇪"
        description="نماینده شرکت ROMELA GMBH GERMANY 🇩🇪 - تولید و توزیع انواع روغن‌های موتور با کیفیت بالا"
        keywords="روغن موتور, ROMELA, آلمان, پاد راد صنعت موتور ارس, روغن انتقال خودکار, ATF"
        type="website"
        image="/images/IMG-20250809-WA0001.jpg"
      />
      <div className="min-h-screen">
        {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center py-20 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
        
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="/images/IMG-20250809-WA0001.jpg" 
            alt="Comma System - Glass Fittings & Systems"
            className="w-full h-full object-cover transform scale-110 animate-zoom-slow"
          />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-yellow-500/20 backdrop-blur-sm animate-float"></div>
        <div className="absolute bottom-32 right-16 w-24 h-24 rounded-full bg-yellow-500/20 backdrop-blur-sm animate-float animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 rounded-full bg-yellow-500/20 backdrop-blur-sm animate-float animation-delay-4000"></div>
        
        <div className={`relative z-20 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-6 flex justify-center">
            <span className="inline-flex items-center bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              <Sparkles className="h-4 w-4 ml-2" />
              نماینده شرکت ROMELA GMBH GERMANY 🇩🇪
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            شرکت پاد راد صنعت موتور ارس
            <br />
            <span className="text-yellow-500">تولید و توزیع روغن‌های موتور</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
            تولید و توزیع انواع روغن‌های موتور با کیفیت بالا از برند آلمانی ROMELA. 
            راه‌حل‌های تخصصی برای تمامی نیازهای خودرویی شما.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/products"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg inline-flex items-center justify-center group"
            >
              مشاهده محصولات
              <ArrowRight className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/about"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-black transition-all duration-300 transform hover:-translate-y-1 text-lg"
            >
              بیشتر بدانید
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              خدمات اصلی ما
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ما راه‌حل‌های جامعی برای تمامی نیازهای روغن‌موتوری شما با پشتیبانی فنی و مهندسی متخصص ارائه می‌دهیم.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group"
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-yellow-200 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <Link 
                  to={service.link}
                  className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors group-hover:translate-x-1"
                >
                  بیشتر بدانید
                  <ChevronRight className="mr-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              محصولات ویژه
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              مجموعه‌ای از بهترین روغن‌های موتور با کیفیت بالا برای تمامی انواع خودروها.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      {product.tag}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold text-gray-900 ml-1">{product.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.price}</p>
                  <Link 
                    to="/products"
                    className="inline-flex items-center justify-center w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
                  >
                    مشاهده جزئیات
                    <ArrowRight className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                درباره شرکت پاد راد صنعت موتور ارس
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                شرکت پاد راد صنعت موتور ارس نماینده انحصاری شرکت ROMELA GMBH آلمان است که یکی از بزرگترین و قدیمی‌ترین تولیدکنندگان روغن‌های موتور در آلمان محسوب می‌شود.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                ما با هدف تأمین نیازهای صنعت خودرو و ارائه راه‌حل‌های تخصصی در زمینه روغن‌های موتور، از تیم فنی و مهندسی متخصص برای طراحی و پیاده‌سازی خدمات جدید استفاده می‌کنیم.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">2024</div>
                  <div className="text-sm text-gray-600">تأسیس</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">100+</div>
                  <div className="text-sm text-gray-600">محصول</div>
                </div>
              </div>
              
              <Link 
                to="/about"
                className="inline-flex items-center bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-yellow-300"
              >
                بیشتر درباره ما
                <ArrowRight className="mr-2 h-5 w-5" />
              </Link>
            </div>
            
            <div className="relative">
              <img 
                src="/images/IMG-20250809-WA0002.jpg" 
                alt="Comma System Showroom"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold text-yellow-600 mb-2">100%</div>
                <div className="text-sm text-gray-600">کیفیت آلمانی</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            آماده برای انتخاب بهترین روغن موتور؟
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            با تیم متخصص ما تماس بگیرید تا در مورد نیازهای خودرویی خود صحبت کنید و بهترین راه‌حل‌های روغن‌موتوری را کشف کنید.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg"
            >
              دریافت پیشنهاد رایگان
            </Link>
            <Link 
              to="/products"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-black transition-all duration-300 transform hover:-translate-y-1 text-lg"
            >
              مشاهده محصولات
            </Link>
          </div>
        </div>
      </section>
      </div>
    </>
  )
}

export default Home