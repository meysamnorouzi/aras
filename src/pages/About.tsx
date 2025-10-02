import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Users, Award, Globe, CheckCircle, Star } from 'lucide-react'
import { SEO } from '../components/SEO'

const About = () => {
  const stats = [
    { value: '2024', label: 'تأسیس شرکت', icon: <Building2 className="h-6 w-6" /> },
    { value: '100+', label: 'انواع محصول', icon: <Users className="h-6 w-6" /> },
    { value: 'آلمان', label: 'کیفیت آلمانی', icon: <Award className="h-6 w-6" /> },
    { value: 'ROMELA', label: 'نمایندگی انحصاری', icon: <Globe className="h-6 w-6" /> }
  ]

  const services = [
    'روغن موتور برای خودروهای بنزینی',
    'روغن موتور برای خودروهای دیزلی',
    'روغن انتقال خودکار (ATF)',
    'روغن هیدرولیک',
    'روغن گیربکس',
    'روغن‌های ویژه و سفارشی'
  ]

  const applications = [
    'خودروهای شخصی',
    'خودروهای تجاری',
    'خودروهای سنگین',
    'ماشین‌آلات صنعتی',
    'تجهیزات کشاورزی'
  ]

  const values = [
    {
      title: 'تعالی',
      description: 'تجربه طولانی در تولید و توزیع روغن‌های موتور با کیفیت آلمانی.',
      icon: <Star className="h-8 w-8 text-yellow-600" />
    },
    {
      title: 'نوآوری',
      description: 'توسعه مداوم خدمات جدید و راه‌حل‌های اجرایی برای صنعت خودرو.',
      icon: <Award className="h-8 w-8 text-yellow-600" />
    },
    {
      title: 'کیفیت',
      description: 'مواد اولیه با کیفیت بالا و تخصص مهندسی برای عملکرد طولانی‌مدت.',
      icon: <CheckCircle className="h-8 w-8 text-yellow-600" />
    },
    {
      title: 'خدمات',
      description: 'تیم فنی و مهندسی متخصص برای پشتیبانی جامع از پروژه‌ها.',
      icon: <Users className="h-8 w-8 text-yellow-600" />
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            درباره
            <span className="text-yellow-500"> شرکت پاد راد صنعت موتور ارس</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            نماینده انحصاری شرکت ROMELA GMBH آلمان، ارائه‌دهنده روغن‌های موتور با کیفیت بالا برای تمامی انواع خودروها.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-yellow-600">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                داستان ما
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                شرکت پاد راد صنعت موتور ارس نماینده انحصاری شرکت ROMELA GMBH آلمان است که یکی از بزرگترین و قدیمی‌ترین تولیدکنندگان روغن‌های موتور در آلمان محسوب می‌شود.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                این شرکت با هدف تأمین نیازهای صنعت خودرو و ارائه راه‌حل‌های تخصصی در زمینه روغن‌های موتور، از تیم فنی و مهندسی متخصص استفاده می‌کند.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                با توجه به تنوع محصولات ROMELA، تیم طراحی ما قادر به طراحی و پیاده‌سازی خدمات جدید با ایده‌های مناسب و راه‌حل‌های اجرایی برای پروژه‌های مختلف خودرویی است.
              </p>
              
              <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-200 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">اطلاعات شرکت</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">شماره ثبت:</span>
                    <span className="text-gray-600 mr-2">۷۹۴۲</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">شماره ملی:</span>
                    <span className="text-gray-600 mr-2">۱۴۰۱۴۳۹۷۷۹۰</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="/images/IMG-20250809-WA0002.jpg" 
                alt="Comma System Showroom"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-2xl font-bold text-yellow-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">کیفیت آلمانی</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              طیف محصولات ما
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              راه‌حل‌های جامع برای تمامی نیازهای روغن‌موتوری شما با کیفیت بالا و طراحی نوآورانه.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">محصولات اصلی</h3>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-yellow-600 mt-0.5 ml-3 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">کاربردها</h3>
              <ul className="space-y-4">
                {applications.map((application, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-yellow-600 mt-0.5 ml-3 flex-shrink-0" />
                    <span className="text-gray-700">{application}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ارزش‌های ما
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              اصولی که کسب‌وکار ما را هدایت می‌کند و تضمین می‌کند که ارزش استثنایی به مشتریان خود ارائه دهیم.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Manufacturing Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                تولید سفارشی
              </h2>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                با توجه به استفاده از روغن‌های موتور در خودروها و تنوع بالا و کیفیت عالی محصولات، این شرکت طیف وسیعی از برندهای معتبر جهانی را گرد هم آورده تا نیازهای طراحان و مهندسان در این زمینه را تأمین کند.
              </p>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                این شرکت همچنین قابلیت تولید محصولات سفارشی بر اساس نیازهای پروژه و ایده‌های طراحان را دارد.
              </p>
              
              <Link 
                to="/contact"
                className="inline-flex items-center bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg"
              >
                بحث در مورد پروژه سفارشی
                <ArrowRight className="mr-2 h-5 w-5" />
              </Link>
            </div>
            
            <div className="relative">
              <img 
                src="/images/IMG-20250809-WA0003.jpg" 
                alt="Custom Glass Manufacturing"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="text-2xl font-bold text-yellow-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">قابل سفارشی‌سازی</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            آماده برای شروع پروژه خود؟
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            با تیم متخصص ما تماس بگیرید تا در مورد نیازهای خود صحبت کنید و ببینید چگونه روغن‌های موتور با کیفیت ما می‌تواند عملکرد خودروی شما را بهبود بخشد.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg"
            >
              تماس با ما
            </Link>
            <Link 
              to="/products"
              className="bg-black hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg"
            >
              مشاهده محصولات
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
