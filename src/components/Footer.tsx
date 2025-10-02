import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'درباره ما', href: '/about' },
      { name: 'تاریخچه ما', href: '/about' },
      { name: 'تیم ما', href: '/about' },
      { name: 'فرصت‌های شغلی', href: '/about' }
    ],
    products: [
      { name: 'روغن موتور', href: '/products' },
      { name: 'روغن انتقال', href: '/products' },
      { name: 'روغن هیدرولیک', href: '/products' },
      { name: 'روغن گیربکس', href: '/products' }
    ],
    services: [
      { name: 'تولید سفارشی', href: '/products' },
      { name: 'نصب و راه‌اندازی', href: '/products' },
      { name: 'پشتیبانی فنی', href: '/contact' },
      { name: 'نگهداری', href: '/contact' }
    ],
    support: [
      { name: 'تماس با ما', href: '/contact' },
      { name: 'سوالات متداول', href: '/contact' },
      { name: 'دانلودها', href: '/products' },
      { name: 'گارانتی', href: '/contact' }
    ]
  }

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: <Facebook className="h-5 w-5" /> },
    { name: 'Instagram', href: '#', icon: <Instagram className="h-5 w-5" /> },
    { name: 'LinkedIn', href: '#', icon: <Linkedin className="h-5 w-5" /> },
    { name: 'Twitter', href: '#', icon: <Twitter className="h-5 w-5" /> }
  ]

  return (
    <footer className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <img 
                src="/images/logo.png" 
                alt="شرکت پاد راد صنعت موتور ارس" 
                className="h-12 w-auto ml-4"
              />
              <div>
                <h3 className="text-xl font-bold">شرکت پاد راد صنعت موتور ارس</h3>
                <p className="text-gray-400 text-sm">نماینده شرکت ROMELA GMBH GERMANY 🇩🇪</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              نماینده انحصاری شرکت ROMELA GMBH آلمان، ارائه‌دهنده روغن‌های موتور با کیفیت بالا برای تمامی انواع خودروها. بیش از 100 نوع محصول برای کاربردهای مختلف خودرویی.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin className="h-4 w-4 ml-3 text-yellow-500" />
                <span className="text-sm">تهران، خیابان بهشتی، احمد قصیر، خیابان یکم، پلاک ۶، واحد ۷</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-4 w-4 ml-3 text-yellow-500" />
                <span className="text-sm">۰۲۱-۸۸۵۴۹۹۰۳-۴</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-4 w-4 ml-3 text-yellow-500" />
                <span className="text-sm">info@padradmotor.com</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">شرکت</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">محصولات</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">خدمات</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-2">به‌روز بمانید</h4>
              <p className="text-gray-400 text-sm">
                برای دریافت آخرین محصولات، پروژه‌ها و اطلاعات صنعتی در خبرنامه ما عضو شوید.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
              />
              <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:ring-4 focus:ring-yellow-300">
                عضویت
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} شرکت پاد راد صنعت موتور ارس. تمامی حقوق محفوظ است. | نماینده شرکت ROMELA GMBH GERMANY 🇩🇪
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-1"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="grid md:grid-cols-3 gap-6 text-center text-gray-400 text-sm">
              <div>
                <h5 className="font-semibold text-white mb-2">تضمین کیفیت</h5>
                <p>مواد اولیه با کیفیت بالا و تخصص مهندسی برای عملکرد طولانی‌مدت</p>
              </div>
              <div>
                <h5 className="font-semibold text-white mb-2">راه‌حل‌های سفارشی</h5>
                <p>محصولات سفارشی بر اساس نیازهای پروژه و ایده‌های شما</p>
              </div>
              <div>
                <h5 className="font-semibold text-white mb-2">استانداردهای جهانی</h5>
                <p>رعایت استانداردهای کیفیت بین‌المللی با همکاری برندهای معتبر جهانی</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/989912940397"
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="h-8 w-8" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
