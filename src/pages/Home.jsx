import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Truck, ArrowRight, Star, Shield, Clock, Wrench,
  ChevronRight, Award, Users, Phone, CheckCircle2
} from 'lucide-react'
import { categories as fallbackCategories, services, testimonials, stats as fallbackStats } from '../data/products'
import { getHomePageData } from '../services/api'

function Home() {
  const heroRef = useRef(null)
  const [homeData, setHomeData] = useState({
    categories: fallbackCategories,
    stats: fallbackStats,
    brands: ['Godrej', 'Toyota', 'ACE', 'Linde', 'Jungheinrich', 'Manitou', 'XCMG', 'Noblelift', 'Cascade', 'Exide']
  })

  useEffect(() => {
    document.title = 'Gourav Lifters & Crane Services | Material Handling Equipment'
  }, [])

  useEffect(() => {
    let mounted = true
    const loadHomePageData = async () => {
      try {
        const data = await getHomePageData()
        if (!mounted) return
        setHomeData((prev) => ({
          ...prev,
          categories: data.categories?.length ? data.categories : prev.categories,
          stats: data.stats?.length ? data.stats : prev.stats,
          brands: data.brands?.length ? data.brands : prev.brands
        }))
      } catch (error) {
        // Keep fallback UI data if API fails.
      }
    }
    loadHomePageData()
    return () => {
      mounted = false
    }
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  return (
    <div>
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative min-h-[100dvh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&h=1080&fit=crop"
            alt="Industrial warehouse"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/95 via-dark-900/80 to-dark-900/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-brand-400/30 rounded-full animate-float"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-32 md:py-40">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500/20 border border-brand-500/30 rounded-full text-brand-300 text-sm font-medium mb-6">
              <Award size={16} />
              ISO 9001:2015 Certified Company
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            >
              Reliable Lifting{' '}
              <span className="text-gradient from-brand-400 to-orange-300">
                Solutions
              </span>{' '}
              for Every Industry
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
            >
              Leading supplier of forklifts, stackers, cranes & material handling equipment in India.
              Sales, rentals, AMC & spare parts — all under one roof.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link
                to="/catalog"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold rounded-xl shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:scale-105 transition-all"
              >
                Browse Products
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
              >
                <Phone size={18} />
                Get a Quote
              </Link>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              variants={fadeInUp}
              className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {homeData.stats.map((stat) => (
                <div key={stat.id}>
                  <div className="text-2xl md:text-3xl font-bold text-brand-400">{stat.value}</div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
              What We Offer
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Complete Material Handling Solutions
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-500 max-w-2xl mx-auto">
              From equipment sales to maintenance, we provide end-to-end solutions for all your lifting and material handling needs.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
              >
                <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                  {service.icon === 'ShoppingCart' && <Truck className="text-white" size={24} />}
                  {service.icon === 'Clock' && <Clock className="text-white" size={24} />}
                  {service.icon === 'Settings' && <Wrench className="text-white" size={24} />}
                  {service.icon === 'Package' && <Shield className="text-white" size={24} />}
                </div>
                <h3 className="text-lg font-bold text-dark-900 mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
              Our Products
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Browse by Category
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-500 max-w-2xl mx-auto">
              Explore our wide range of material handling equipment across four major categories.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeData.categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/catalog/${cat.id}`}
                  className="group block relative overflow-hidden rounded-2xl aspect-[4/5]"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/40 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} mb-4 shadow-lg`}>
                      <span className="text-white text-lg font-bold">{cat.name[0]}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{cat.name}</h3>
                    <p className="text-gray-300 text-sm mb-3">{cat.description}</p>
                    <div className="flex items-center gap-2 text-brand-400 text-sm font-medium">
                      <span>{cat.count} Products</span>
                      <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-8 py-4 bg-dark-900 text-white font-semibold rounded-xl hover:bg-dark-800 transition-all"
            >
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-6">
                Trusted by 200+ Businesses Across India
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                With over 15 years of experience in the material handling industry, we understand your needs and deliver solutions that drive efficiency and safety in your operations.
              </p>

              <div className="space-y-4">
                {[
                  'Genuine equipment from top brands like Godrej, Toyota, ACE, Linde',
                  'Competitive pricing with flexible financing options',
                  '24/7 emergency breakdown support and spare parts availability',
                  'Trained technicians for installation, training, and maintenance',
                  'Pan-India delivery with site inspection before purchase'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-brand-500 shrink-0 mt-0.5" size={20} />
                    <span className="text-dark-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop"
                  alt="Industrial equipment"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-5 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center">
                    <Users className="text-brand-600" size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-dark-900">200+</div>
                    <div className="text-sm text-gray-500">Happy Clients</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
              Testimonials
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              What Our Clients Say
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={18} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-dark-700 mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-dark-900 text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS MARQUEE */}
      <section className="py-16 bg-dark-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <p className="text-center text-gray-400 text-sm uppercase tracking-widest">Trusted Brands We Deal In</p>
        </div>
        <div className="relative">
          <div className="flex gap-16 animate-marquee whitespace-nowrap">
            {homeData.brands.map((brand, i) => (
              <span key={i} className="text-2xl md:text-3xl font-bold text-dark-700 hover:text-brand-500 transition-colors cursor-default">
                {brand}
              </span>
            ))}
            {homeData.brands.map((brand, i) => (
              <span key={`dup-${i}`} className="text-2xl md:text-3xl font-bold text-dark-700 hover:text-brand-500 transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
