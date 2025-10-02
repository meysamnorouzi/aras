import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Building2 } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'دفتر تهران',
      details: 'تهران، خیابان بهشتی، احمد قصیر، خیابان یکم، پلاک ۶، واحد ۷'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'فروشگاه تهران',
      details: 'تهران، خیابان اکباتان، کوچه نفیسی، پاساژ ناظم الاطباء، طبقه چهارم، پلاک ۱۲'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'کارخانه',
      details: 'منطقه آزاد تجاری صنعتی ارس، فاز یک صنعتی، خیابان PR۸/۳'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'دفتر آلمان',
      details: 'Markt STR. 10 Koln 50968 Germany'
    }
  ]

  const phoneNumbers = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'تلفن دفتر تهران',
      details: '۰۲۱-۸۸۵۴۹۹۰۳-۴'
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'تلفن فروشگاه',
      details: '۰۲۱-۳۶۶۱۳۱۲۱'
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: 'واتساپ',
      details: '۰۹۱۲-۱۹۰۸۷۸۵'
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'تلفن آلمان',
      details: '۰۲۲۱-۳۰۰۸۷۶۴۳'
    }
  ]

  const services = [
    'خدمات رایگان و گارانتی',
    'مشاوره فنی',
    'راه‌حل‌های طراحی سفارشی',
    'پشتیبانی نصب',
    'خدمات پس از فروش'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            تماس با
            <span className="text-yellow-500"> ما</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            آماده برای بهبود عملکرد خودروی خود با روغن‌های موتور با کیفیت؟ با تیم متخصص ما تماس بگیرید برای مشاوره، پیشنهاد و راه‌حل‌های سفارشی.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              اطلاعات تماس
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              آدرس‌ها و شماره‌های تماس تمامی دفاتر و فروشگاه‌های ما
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-yellow-600">
                    {info.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-gray-600 leading-relaxed">{info.details}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {phoneNumbers.map((phone, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-yellow-600">
                    {phone.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{phone.title}</h3>
                <p className="text-gray-600 leading-relaxed">{phone.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">پیام خود را ارسال کنید</h2>
              <p className="text-gray-600 mb-8">
                فرم زیر را پر کنید و تیم ما ظرف 24 ساعت با شما تماس خواهد گرفت.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      نام کامل *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                      placeholder="نام کامل خود را وارد کنید"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter company name"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your project requirements..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-400 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-yellow-300 text-lg inline-flex items-center justify-center group"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
            
            {/* Contact Details & Services */}
            <div className="space-y-8">
              {/* Company Info */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mr-4">
                    <Building2 className="h-6 w-6 text-yellow-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Comma System</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Exclusive representative of Metalglas Bonomi since 1925, delivering premium glass fittings and systems for modern architecture.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2 text-yellow-500" />
                    <span>Business Hours: Mon-Fri 9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 text-yellow-500" />
                    <span>Tehran, Iran</span>
                  </div>
                </div>
              </div>
              
              {/* Services */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Services</h3>
                <ul className="space-y-3">
                  {services.map((service, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* CTA */}
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-8 rounded-2xl text-white text-center">
                <h3 className="text-2xl font-bold mb-4">Need Immediate Assistance?</h3>
                <p className="mb-6 text-yellow-100">
                  Call us directly for urgent inquiries and technical support.
                </p>
                <a 
                  href="tel:+982191007601"
                  className="inline-flex items-center bg-white text-yellow-600 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors duration-300"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visit Our Showroom
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Located in the heart of Tehran's industrial district, our showroom showcases our complete range of premium glass fittings.
            </p>
          </div>
          
          <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MapPin className="h-16 w-16 mx-auto mb-4" />
              <p className="text-lg font-semibold">Interactive Map</p>
              <p className="text-sm">Map integration would go here</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              <strong>Address:</strong> No.28C, Behshazi Industrial City, Ahmad Abad Mostofi Area, Tehran, Iran
            </p>
            <p className="text-gray-600">
              <strong>Directions:</strong> Located in the industrial district, easily accessible by major roads and public transportation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Get in touch with our expert team today for a free consultation and quote on your glass fitting project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+982191007601"
              className="bg-yellow-500 hover:bg-yellow-400 text-white font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg inline-flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Us Now
            </a>
            <a 
              href="https://wa.me/989912940397"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-green-300 text-lg inline-flex items-center justify-center"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
