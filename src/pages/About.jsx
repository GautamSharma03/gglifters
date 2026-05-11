import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Award, Users, Target, TrendingUp, Shield, Truck,
  CheckCircle2, Star, ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { stats, testimonials } from '../data/products'

function About() {
  useEffect(() => {
    document.title = 'About Us | Gourav Lifters'
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const values = [
    {
      icon: Shield,
      title: 'Quality First',
      description: 'We never compromise on quality. Every piece of equipment we sell or rent undergoes rigorous inspection and testing.'
    },
    {
      icon: Users,
      title: 'Customer Centric',
      description: 'Our customers are at the heart of everything we do. We listen, understand, and deliver solutions that exceed expectations.'
    },
    {
      icon: Target,
      title: 'Integrity',
      description: 'We believe in transparent pricing, honest recommendations, and building long-term relationships based on trust.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We continuously evolve with the latest technology and industry trends to offer cutting-edge material handling solutions.'
    }
  ]

  const milestones = [
    { year: '2010', title: 'Company Founded', desc: 'Started as a small forklift rental service in Delhi' },
    { year: '2013', title: 'Expanded to Sales', desc: 'Began selling new and refurbished equipment' },
    { year: '2016', title: 'Pan-India Operations', desc: 'Extended services across major Indian cities' },
    { year: '2019', title: 'ISO Certification', desc: 'Achieved ISO 9001:2015 quality certification' },
    { year: '2022', title: '500+ Equipment Sold', desc: 'Milestone of 500+ successful equipment deliveries' },
    { year: '2025', title: 'Industry Leader', desc: 'Recognized as a leading material handling solutions provider' }
  ]

  return (
    <div className="min-h-screen bg-gray-50 pt-24 md:pt-28">
      {/* Hero */}
      <div className="relative bg-dark-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 80% 50%, #ea580c 0%, transparent 50%)'
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 bg-brand-500/20 text-brand-300 text-sm font-semibold rounded-full mb-6">
              About Our Company
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Building India's Lifting{' '}
              <span className="text-gradient from-brand-400 to-orange-300">Future</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-gray-300 text-lg md:text-xl leading-relaxed">
              For over 15 years, Gourav Lifters & Crane Services has been the trusted partner for businesses 
              seeking reliable material handling equipment and comprehensive lifting solutions across India.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-brand-600 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* About Content */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-6">
              From Humble Beginnings to Industry Leadership
            </h2>
            <div className="space-y-4 text-gray-500 leading-relaxed">
              <p>
                Founded in 2010, Gourav Lifters & Crane Services started as a small forklift rental operation 
                serving local warehouses in Delhi. What began with just three machines has grown into one of 
                India's most trusted material handling equipment providers.
              </p>
              <p>
                Today, we offer a comprehensive range of services including equipment sales, rentals, annual 
                maintenance contracts, spare parts supply, and operator training programs. Our commitment to 
                quality and customer satisfaction has earned us the trust of over 200 businesses across India.
              </p>
              <p>
                We are an ISO 9001:2015 certified company, and our team of trained technicians and engineers 
                ensures that every piece of equipment we deliver meets the highest standards of safety and performance.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 transition-colors"
              >
                Browse Products
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 text-dark-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=500&fit=crop"
                    alt="Warehouse operations"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop"
                    alt="Industrial equipment"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=300&fit=crop"
                    alt="Material handling"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=500&fit=crop"
                    alt="Construction site"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              What Drives Us
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our core values shape every decision we make and every interaction we have with our customers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-brand-500 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg shadow-brand-500/25">
                  <value.icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-bold text-dark-900 mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-5xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
            Our Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
            Milestones & Achievements
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-200 md:-translate-x-px" />

          <div className="space-y-12">
            {milestones.map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Content */}
                <div className={`flex-1 ml-12 md:ml-0 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm inline-block">
                    <span className="inline-block px-3 py-1 bg-brand-500 text-white text-sm font-bold rounded-lg mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="font-bold text-dark-900 mb-1">{milestone.title}</h3>
                    <p className="text-gray-500 text-sm">{milestone.desc}</p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-brand-500 rounded-full border-4 border-white shadow-md md:-translate-x-1.5 mt-6" />

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              What Our Clients Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8"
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
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-700">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready to Work With Us?</h2>
              <p className="text-brand-100">Let's discuss your material handling requirements today.</p>
            </div>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-brand-700 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all whitespace-nowrap"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
