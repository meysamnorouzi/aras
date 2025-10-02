import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Star, Download, Eye, ArrowRight } from 'lucide-react'

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('ALL')

  const categories = [
    { id: 'ALL', name: 'همه' },
    { id: 'MOTOROIL', name: 'روغن موتور' },
    { id: 'ATF', name: 'روغن انتقال' },
    { id: 'HYDRAULIC', name: 'روغن هیدرولیک' },
    { id: 'GEAR', name: 'روغن گیربکس' },
    { id: 'SPECIAL', name: 'ویژه' }
  ]

  const products = [
    {
      id: 1,
      name: 'روغن موتور ATF HC-Synthese',
      category: 'ATF',
      description: 'روغن انتقال خودکار با کیفیت بالا برای تمامی خودروهای اتوماتیک. مناسب برای تمام فصول و شرایط آب و هوایی.',
      features: ['صرفه‌جویی در مصرف سوخت', 'خواص عالی استارت سرد', 'خواص شوینده و پراکنده‌کننده'],
      price: 'قیمت بر اساس درخواست',
      image: '/images/IMG-20250809-WA0003.jpg',
      tag: 'جدید',
      specs: {
        'نوع': 'ATF HC-Synthese',
        'مناسب برای': 'خودروهای اتوماتیک',
        'کیفیت': 'آلمانی'
      }
    },
    {
      id: 2,
      name: 'روغن موتور 5W-30',
      category: 'MOTOROIL',
      description: 'روغن موتور با گرید 5W-30 مناسب برای تمام فصول. محافظت عالی در برابر سایش و خوردگی.',
      features: ['مناسب برای تمام فصول', 'محافظت عالی در برابر سایش', 'رفتار ویسکوزیته پایدار'],
      price: 'قیمت بر اساس درخواست',
      image: '/images/IMG-20250809-WA0004.jpg',
      tag: 'محبوب',
      specs: {
        'نوع': '5W-30',
        'مناسب برای': 'خودروهای بنزینی',
        'کیفیت': 'آلمانی'
      }
    },
    {
      id: 3,
      name: 'روغن موتور 10W-40',
      category: 'MOTOROIL',
      description: 'روغن موتور با گرید 10W-40 برای خودروهای سنگین و دیزلی. مقاوم در برابر حرارت بالا.',
      features: ['مناسب برای خودروهای سنگین', 'مقاوم در برابر حرارت', 'تبخیر کم'],
      price: 'قیمت بر اساس درخواست',
      image: '/images/IMG-20250809-WA0005.jpg',
      tag: 'ویژه',
      specs: {
        'نوع': '10W-40',
        'مناسب برای': 'خودروهای دیزلی',
        'کیفیت': 'آلمانی'
      }
    },
    {
      id: 4,
      name: 'Single GLASS DOOR',
      category: 'GLASSDOOR',
      description: 'A vital component in most buildings these days, single-glazed GLASSDOOR bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/maxi-2023-1-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 5,
      name: 'Single GLASS DOOR',
      category: 'GLASSDOOR',
      description: 'A vital component in most buildings these days, single-glazed GLASSDOOR bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/Rimadesio_Velaria_02-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 6,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2021_09_14_10_25_IMG_1343-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 7,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2023_11_07_20_07_IMG_0128-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 8,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2023_12_01_15_23_IMG_0133-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 9,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2023_12_01_15_43_IMG_0134-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 10,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2023_12_01_15_56_IMG_0135-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 11,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2024_06_13_12_43_IMG_3751-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 12,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_1477-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 13,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_1938-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 14,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_1945-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 15,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_3620-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 16,
      name: 'Single GLASS DOOR',
      category: 'HANDRAIL',
      description: 'A vital component in most buildings these days, single-glazed HANDRAIL bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_8994-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 17,
      name: 'Single GLASS DOOR',
      category: 'PARTITIONS',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/_DSC5784-Edit-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 18,
      name: 'Single GLASS DOOR',
      category: 'PARTITIONS',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/94f296bd1-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 19,
      name: 'Single GLASS DOOR',
      category: 'PARTITIONS',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/HenryGlassSISTEMA-PARETI-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 20,
      name: 'Single GLASS DOOR',
      category: 'PARTITIONS',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/Ibra-Showers-7-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 21,
      name: 'Single GLASS DOOR',
      category: 'PARTITIONS',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/Laccati-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 22,
      name: 'Single GLASS DOOR',
      category: 'PARTITIONS',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/lock-for-glass-mini-1-b-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 23,
      name: 'Single GLASS DOOR',
      category: 'SAUNA',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2018_05_14_13_47_IMG_1342-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 24,
      name: 'Single GLASS DOOR',
      category: 'SAUNA',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_0544-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 25,
      name: 'Single GLASS DOOR',
      category: 'SAUNA',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_9275-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 26,
      name: 'Single GLASS DOOR',
      category: 'SHOWER',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2015_07_29_06_11_IMG_1340-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 27,
      name: 'Single GLASS DOOR',
      category: 'SHOWER',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2024_04_25_12_58_IMG_2724-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 28,
      name: 'Single GLASS DOOR',
      category: 'SHOWER',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2024_04_25_12_58_IMG_2725-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 29,
      name: 'Single GLASS DOOR',
      category: 'SHOWER',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2024_09_09_13_12_IMG_0854-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 30,
      name: 'Single GLASS DOOR',
      category: 'SHOWER',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/2024_11_06_09_57_IMG_3009-min.jpg',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 31,
      name: 'Single GLASS DOOR',
      category: 'SHOWER',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_0542-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
    {
      id: 32,
      name: 'Single GLASS DOOR',
      category: 'SHOWER',
      description: 'A vital component in most buildings these days, single-glazed PARTITIONS bring a contemporary yet timeless style to any space.',
      features: ['Up to 40dB Rw Sound Reduction', 'Maximum Height 4 meters', 'Minimalist design with flexibility'],
      price: 'Custom Quote',
      image: '/images/IMG_4330-min.JPG',
      tag: 'NEW',
      specs: {
        'Sound Reduction': 'Up to 40dB Rw',
        'Maximum Height': '4 meters',
        'Design': 'Minimalist with flexibility'
      }
    },
  ]

  const filteredProducts = activeCategory === 'ALL' 
    ? products 
    : products.filter(product => product.category === activeCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            محصولات روغن موتور
            <span className="text-yellow-500"> ROMELA</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            مجموعه کاملی از روغن‌های موتور با کیفیت آلمانی برای تمامی انواع خودروها و کاربردهای مختلف.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                  activeCategory === category.id
                    ? 'bg-yellow-500 text-black shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback to a default image if the product image doesn't exist
                      e.currentTarget.src = '/images/IMG-20250809-WA0001.jpg'
                    }}
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      {product.tag}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-4">
                      <button className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition-colors">
                        <Eye className="h-5 w-5" />
                      </button>
                      <button className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition-colors">
                        <Download className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                  
                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">ویژگی‌های کلیدی:</h4>
                    <ul className="space-y-1">
                      {product.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full ml-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-yellow-600">{product.price}</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-semibold text-gray-700 mr-1">4.8</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link 
                      to={`/products/${product.id}`}
                      className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg text-center group"
                    >
                      مشاهده جزئیات
                      <ArrowRight className="inline mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button className="bg-yellow-500 hover:bg-yellow-400 text-black p-3 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
              <p className="text-gray-500">Try selecting a different category or contact us for custom solutions.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            نیاز به راه‌حل‌های سفارشی؟
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            تیم ما می‌تواند محصولات سفارشی بر اساس نیازهای پروژه و ایده‌های شما تولید کند. 
            برای دریافت پیشنهاد شخصی‌سازی شده با ما تماس بگیرید.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4 focus:ring-yellow-300 text-lg"
            >
              دریافت پیشنهاد سفارشی
            </Link>
            <Link 
              to="/products"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-black transition-all duration-300 transform hover:-translate-y-1 text-lg"
            >
              مشاهده تمام محصولات
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Products
