import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, Phone, Mail, CheckCircle2,
  Zap, Fuel, Ruler, Tag, Weight, ArrowUpDown, Calendar,
  Shield, Wrench, Clock, Package, Share2, Heart
} from 'lucide-react'
import { categories as fallbackCategories } from '../data/products'
import { getProductById, getProducts, toImageUrl } from '../services/api'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [showInquiryForm, setShowInquiryForm] = useState(false)
  const [product, setProduct] = useState(null)
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  })

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const [current, list] = await Promise.all([getProductById(id), getProducts()])
        if (!mounted) return
        setProduct(current)
        setAllProducts(list)
      } catch (error) {
        if (!mounted) return
        setProduct(null)
        setAllProducts([])
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [id])

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | Gourav Lifters`
      window.scrollTo(0, 0)
    }
  }, [product])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-24">
        <p className="text-gray-500">Loading product...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-24">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-dark-900 mb-4">Product Not Found</h2>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
          <Link to="/catalog" className="px-6 py-3 bg-brand-500 text-white rounded-xl font-semibold">
            Back to Catalog
          </Link>
        </div>
      </div>
    )
  }

  // Get related products (same category, exclude current)
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p._id !== product._id)
    .slice(0, 3)

  const category = fallbackCategories.find(c => c.id === product.category)

  const getPowerIcon = (power) => {
    if (power === 'Electric') return <Zap size={18} className="text-yellow-500" />
    if (power === 'Diesel') return <Fuel size={18} className="text-gray-500" />
    return <Ruler size={18} className="text-blue-500" />
  }

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will contact you shortly.')
    setShowInquiryForm(false)
    setFormData({ name: '', email: '', phone: '', company: '', message: '' })
  }

  const specItems = [
    { icon: Weight, label: 'Capacity', value: product.capacity },
    { icon: ArrowUpDown, label: 'Lift Height', value: product.liftHeight },
    { icon: Zap, label: 'Power Type', value: product.power },
    { icon: Tag, label: 'Brand', value: product.brand },
    { icon: Calendar, label: 'Condition', value: product.condition },
    { icon: Shield, label: 'Warranty', value: '1 Year Standard' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pt-24 md:pt-28">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ArrowLeft size={14} className="rotate-180" />
            <Link to="/catalog" className="hover:text-brand-600 transition-colors">Products</Link>
            <ArrowLeft size={14} className="rotate-180" />
            <Link to={`/catalog/${product.category}`} className="hover:text-brand-600 transition-colors">
              {category?.name}
            </Link>
            <ArrowLeft size={14} className="rotate-180" />
            <span className="text-dark-900 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3]">
                <img
                  src={toImageUrl(product.image)}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-4 py-1.5 bg-brand-500 text-white text-sm font-semibold rounded-lg shadow-lg">
                    {product.badge}
                  </span>
                )}
                <span className={`absolute top-4 right-4 px-4 py-1.5 text-sm font-semibold rounded-lg shadow-lg ${
                  product.condition === 'New' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                }`}>
                  {product.condition}
                </span>
              </div>
            </div>

            {/* Thumbnail gallery (simulated) */}
            <div className="flex gap-3 mt-4">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'border-brand-500 shadow-md' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={toImageUrl(product.image)}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className={`inline-block px-3 py-1 bg-gradient-to-r ${category?.color || 'from-gray-500 to-gray-600'} text-white text-xs font-medium rounded-lg mb-3`}>
                  {category?.name}
                </span>
                <h1 className="text-3xl md:text-4xl font-bold text-dark-900">{product.name}</h1>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-3 rounded-xl border transition-all ${
                    isLiked ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-gray-200 text-gray-400 hover:text-red-400'
                  }`}
                >
                  <Heart size={20} className={isLiked ? 'fill-current' : ''} />
                </button>
                <button className="p-3 rounded-xl border border-gray-200 bg-white text-gray-400 hover:text-brand-600 transition-colors">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Price */}
            <div className="bg-brand-50 rounded-xl p-5 mb-6">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm text-gray-500">Starting from</span>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-brand-600">{product.price}</div>
              <p className="text-sm text-gray-500 mt-1">* Price may vary based on configuration and location</p>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {specItems.map((spec, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                  <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
                    <spec.icon size={18} className="text-brand-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">{spec.label}</div>
                    <div className="text-sm font-semibold text-dark-900">{spec.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={() => setShowInquiryForm(true)}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-[1.02] transition-all"
              >
                <Mail size={20} />
                Send Inquiry
              </button>
              <a
                href="tel:+919876543210"
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-dark-900 text-white font-bold rounded-xl hover:bg-dark-800 transition-all"
              >
                <Phone size={20} />
                Call Now
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Shield, text: '1 Year Warranty' },
                { icon: Wrench, text: 'Free Installation' },
                { icon: Clock, text: '24/7 Support' },
                { icon: Package, text: 'Genuine Parts' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                  <item.icon size={16} className="text-brand-500" />
                  {item.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features & Details */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-8"
          >
            <h2 className="text-2xl font-bold text-dark-900 mb-6">Key Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <CheckCircle2 size={20} className="text-brand-500 shrink-0 mt-0.5" />
                  <span className="text-dark-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <h3 className="text-xl font-bold text-dark-900 mb-4">Product Description</h3>
              <div className="space-y-4 text-gray-500 leading-relaxed">
                <p>
                  The {product.name} is engineered for optimal performance in demanding industrial environments. 
                  Built with precision and durability in mind, this equipment delivers exceptional reliability 
                  and efficiency for your material handling operations.
                </p>
                <p>
                  Featuring advanced {product.power.toLowerCase()} technology, this {category?.name.toLowerCase().slice(0, -1)} 
                  offers superior lifting capabilities with a capacity of {product.capacity} and a maximum lift height 
                  of {product.liftHeight}. The robust construction ensures long service life even under continuous heavy-duty use.
                </p>
                <p>
                  Ideal for warehouses, manufacturing plants, construction sites, and logistics centers, 
                  this equipment comes with comprehensive warranty coverage and nationwide service support 
                  from Gourav Lifters & Crane Services.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Contact Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-dark-900 mb-4">Need Help?</h3>
              <p className="text-gray-500 text-sm mb-5">
                Our experts are ready to help you choose the right equipment for your needs.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 p-3 bg-brand-50 rounded-xl text-brand-700 font-medium hover:bg-brand-100 transition-colors"
                >
                  <Phone size={18} />
                  +91 98765 43210
                </a>
                <a
                  href="mailto:info@gouravlifters.com"
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl text-dark-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  <Mail size={18} />
                  info@gouravlifters.com
                </a>
              </div>
            </div>

            {/* Services Card */}
            <div className="bg-dark-900 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-4">Our Services</h3>
              <ul className="space-y-3">
                {[
                  'Equipment Sales (New & Used)',
                  'Short & Long-term Rentals',
                  'Annual Maintenance Contracts',
                  'Spare Parts & Accessories',
                  'Operator Training Programs',
                  'Site Inspection & Consultation'
                ].map((service, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 size={14} className="text-brand-400 shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-dark-900">Related Products</h2>
              <Link
                to={`/catalog/${product.category}`}
                className="flex items-center gap-1 text-brand-600 font-semibold hover:text-brand-700 transition-colors"
              >
                View All
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp._id}
                  to={`/product/${rp._id}`}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={toImageUrl(rp.image)}
                      alt={rp.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute bottom-3 left-3">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-dark-900 text-xs font-medium rounded-lg">
                        {rp.brand}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-dark-900 group-hover:text-brand-600 transition-colors mb-2">
                      {rp.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-brand-600">{rp.price}</span>
                      <span className="text-sm text-gray-400">{rp.capacity}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Inquiry Modal */}
      {showInquiryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowInquiryForm(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-dark-900">Product Inquiry</h3>
                <p className="text-sm text-gray-500">{product.name}</p>
              </div>
              <button
                onClick={() => setShowInquiryForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft size={20} className="rotate-180" />
              </button>
            </div>

            <form onSubmit={handleInquirySubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">Phone *</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="john@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Company</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Your Company Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Message</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
