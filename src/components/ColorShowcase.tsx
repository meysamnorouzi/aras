import React from 'react'

const ColorShowcase = () => {
  const colorPalettes = [
    {
      name: 'Mint',
      colors: ['mint-50', 'mint-100', 'mint-200', 'mint-300', 'mint-400', 'mint-500', 'mint-600', 'mint-700', 'mint-800', 'mint-900', 'mint-950']
    },
    {
      name: 'Primary',
      colors: ['primary-50', 'primary-100', 'primary-200', 'primary-300', 'primary-400', 'primary-500', 'primary-600', 'primary-700', 'primary-800', 'primary-900', 'primary-950']
    },
    {
      name: 'Accent',
      colors: ['accent-50', 'accent-100', 'accent-200', 'accent-300', 'accent-400', 'accent-500', 'accent-600', 'accent-700', 'accent-800', 'accent-900', 'accent-950']
    },
    {
      name: 'Neutral',
      colors: ['neutral-50', 'neutral-100', 'neutral-200', 'neutral-300', 'neutral-400', 'neutral-500', 'neutral-600', 'neutral-700', 'neutral-800', 'neutral-900', 'neutral-950']
    }
  ]

  const components = [
    { name: 'Primary Button', class: 'bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-primary-300' },
    { name: 'Secondary Button', class: 'bg-gradient-to-r from-neutral-100 to-neutral-200 text-neutral-800 font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:ring-4 focus:ring-neutral-300' },
    { name: 'Outline Button', class: 'bg-transparent border-2 border-primary-600 text-primary-600 font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:bg-primary-600 hover:text-white focus:ring-4 focus:ring-primary-300' },
    { name: 'Mint Button', class: 'bg-gradient-to-r from-mint-500 to-mint-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-mint-300' },
    { name: 'Accent Button', class: 'bg-gradient-to-r from-accent-500 to-accent-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-accent-300' }
  ]

  const cards = [
    { name: 'Modern Card', class: 'bg-white rounded-2xl shadow-lg border border-neutral-200 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl' },
    { name: 'Mint Card', class: 'bg-gradient-to-br from-mint-50 to-mint-100 rounded-2xl shadow-lg border border-mint-200 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl' },
    { name: 'Primary Card', class: 'bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl shadow-lg border border-primary-200 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl' }
  ]

  const badges = [
    { name: 'Primary Badge', class: 'inline-flex items-center bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md' },
    { name: 'Mint Badge', class: 'inline-flex items-center bg-gradient-to-r from-mint-500 to-mint-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md' },
    { name: 'Accent Badge', class: 'inline-flex items-center bg-gradient-to-r from-accent-500 to-accent-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md' }
  ]

  const inputs = [
    { name: 'Modern Input', class: 'w-full px-4 py-3 border-2 border-neutral-300 rounded-xl transition-all duration-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-200 outline-none' },
    { name: 'Mint Input', class: 'w-full px-4 py-3 border-2 border-mint-300 rounded-xl transition-all duration-200 focus:border-mint-500 focus:ring-4 focus:ring-mint-200 outline-none' }
  ]

  const sections = [
    { name: 'Hero Section', class: 'relative py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900' },
    { name: 'Mint Section', class: 'relative py-20 bg-gradient-to-br from-mint-900 via-mint-800 to-mint-900' },
    { name: 'Accent Section', class: 'relative py-20 bg-gradient-to-br from-accent-900 via-accent-800 to-accent-900' },
    { name: 'Content Section', class: 'py-16 bg-white' },
    { name: 'Alt Section', class: 'py-16 bg-neutral-50' }
  ]

  return (
    <div className="min-h-screen bg-neutral-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-6">
            نمایش رنگ‌ها و کامپوننت‌ها
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            نمایش کامل پالت‌های رنگی سفارشی و کامپوننت‌های طراحی شده با Tailwind CSS v4
          </p>
        </div>

        {/* Color Palettes */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">پالت‌های رنگی</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {colorPalettes.map((palette) => (
              <div key={palette.name} className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">{palette.name}</h3>
                <div className="grid grid-cols-11 gap-2">
                  {palette.colors.map((color) => (
                    <div key={color} className="text-center">
                      <div className={`w-8 h-8 rounded-lg bg-${color} border border-neutral-200 mb-1`}></div>
                      <span className="text-xs text-neutral-600">{color.split('-')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">دکمه‌ها</h2>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {components.map((component) => (
                <div key={component.name} className="text-center">
                  <button className={`${component.class} w-full mb-2`}>
                    {component.name}
                  </button>
                  <p className="text-sm text-neutral-600">{component.class}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">کارت‌ها</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cards.map((card) => (
              <div key={card.name} className={`${card.class} p-6`}>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">{card.name}</h3>
                <p className="text-neutral-600 mb-4">
                  این یک نمونه کارت با استایل {card.name} است که از کلاس {card.class} استفاده می‌کند.
                </p>
                <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-primary-300 text-sm">اقدام</button>
              </div>
            ))}
          </div>
        </section>

        {/* Badges */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">نشان‌ها</h2>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex flex-wrap gap-4 justify-center">
              {badges.map((badge) => (
                <div key={badge.name} className="text-center">
                  <span className={`${badge.class} mb-2 inline-block`}>
                    {badge.name}
                  </span>
                  <p className="text-sm text-neutral-600">{badge.class}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Inputs */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">ورودی‌ها</h2>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {inputs.map((input) => (
                <div key={input.name}>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    {input.name}
                  </label>
                  <input
                    type="text"
                    placeholder={`نمونه ${input.name}`}
                    className={input.class}
                  />
                  <p className="text-sm text-neutral-600 mt-2">{input.class}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sections */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">بخش‌ها</h2>
          <div className="space-y-8">
            {sections.map((section) => (
              <div key={section.name} className={`${section.class} rounded-2xl`}>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">
                    {section.name}
                  </h3>
                  <p className="text-lg mb-4">
                    این یک نمونه {section.name} است که از کلاس {section.class} استفاده می‌کند.
                  </p>
                  <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-primary-300">اقدام</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Glass Effects */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">اثرات شیشه‌ای</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 shadow-glass p-8 rounded-2xl text-center">
              <h3 className="text-xl font-semibold text-white mb-4">Glass Effect</h3>
              <p className="text-white/80 mb-4">اثر شیشه‌ای پایه</p>
              <button className="bg-transparent border-2 border-white text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:bg-white hover:text-mint-900 focus:ring-4 focus:ring-white/30">اقدام</button>
            </div>
            <div className="bg-mint-500/10 backdrop-blur-md border border-mint-500/20 shadow-glass p-8 rounded-2xl text-center">
              <h3 className="text-xl font-semibold text-mint-800 mb-4">Mint Glass</h3>
              <p className="text-mint-700 mb-4">اثر شیشه‌ای با رنگ mint</p>
              <button className="bg-gradient-to-r from-mint-500 to-mint-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-mint-300">اقدام</button>
            </div>
            <div className="bg-primary-500/10 backdrop-blur-md border border-primary-500/20 shadow-glass p-8 rounded-2xl text-center">
              <h3 className="text-xl font-semibold text-primary-800 mb-4">Primary Glass</h3>
              <p className="text-primary-700 mb-4">اثر شیشه‌ای با رنگ primary</p>
              <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:ring-4 focus:ring-primary-300">اقدام</button>
            </div>
          </div>
        </section>

        {/* Animations */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">انیمیشن‌ها</h2>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-mint-500 rounded-full mx-auto mb-4 animate-bounce-gentle"></div>
                <p className="text-sm text-neutral-600">Bounce Gentle</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-500 rounded-full mx-auto mb-4 animate-fade-in-up"></div>
                <p className="text-sm text-neutral-600">Fade In Up</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-accent-500 rounded-full mx-auto mb-4 animate-slide-in-right"></div>
                <p className="text-sm text-neutral-600">Slide In Right</p>
              </div>
            </div>
          </div>
        </section>

        {/* Hover Effects */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">اثرات Hover</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-8 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-center">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Hover Lift</h3>
              <p className="text-neutral-600">کارت با اثر hover lift</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-8 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25 text-center">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Hover Glow</h3>
              <p className="text-neutral-600">کارت با اثر hover glow</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-8 transition-all duration-300 hover:shadow-lg hover:shadow-mint-500/25 text-center">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Mint Glow</h3>
              <p className="text-neutral-600">کارت با اثر hover mint glow</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ColorShowcase
