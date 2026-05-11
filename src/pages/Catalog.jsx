import { useState, useEffect, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Filter, Grid3X3, List, ChevronDown, X,
  SlidersHorizontal, ArrowRight, Tag, Zap, Fuel, Ruler
} from 'lucide-react'
import { categories as fallbackCategories } from '../data/products'
import { getCategories, getProducts, toImageUrl } from '../services/api'

function Catalog() {
  const { categoryId } = useParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(categoryId || 'all')
  const [selectedPower, setSelectedPower] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState(fallbackCategories)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [expandedFilters, setExpandedFilters] = useState({
    category: true,
    power: true,
    brand: true
  })

  useEffect(() => {
    let mounted = true

    const loadCategories = async () => {
      try {
        const apiCategories = await getCategories()
        if (!mounted) return

        const normalizedCategories = apiCategories.map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description || '',
          icon: item.icon || '',
          count: fallbackCategories.find((cat) => cat.id === item.id)?.count || 0,
          color: fallbackCategories.find((cat) => cat.id === item.id)?.color || 'from-gray-500 to-gray-600',
          image: fallbackCategories.find((cat) => cat.id === item.id)?.image || ''
        }))
        setCategories(normalizedCategories)
      } catch (error) {
        if (!mounted) return
        setLoadError(error.message)
      }
    }

    loadCategories()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (categoryId) {
      setSelectedCategory(categoryId)
    }
  }, [categoryId])

  useEffect(() => {
    document.title = selectedCategory === 'all'
      ? 'Product Catalog | Gourav Lifters'
      : `${categories.find(c => c.id === selectedCategory)?.name || 'Products'} | Gourav Lifters`
  }, [selectedCategory, categories])

  useEffect(() => {
    let mounted = true

    const loadProducts = async () => {
      setLoading(true)
      setLoadError('')
      try {
        const apiProducts = await getProducts({
          category: selectedCategory,
          power: selectedPower,
          brand: selectedBrand,
          search: searchQuery
        })
        if (!mounted) return
        setProducts(apiProducts)
      } catch (error) {
        if (!mounted) return
        setLoadError(error.message)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadProducts()
    return () => {
      mounted = false
    }
  }, [selectedCategory, selectedPower, selectedBrand, searchQuery])

  // Get unique brands and power types
  const brands = useMemo(() => [...new Set(products.map(p => p.brand))].sort(), [products])
  const powerTypes = useMemo(() => [...new Set(products.map(p => p.power))].sort(), [products])

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Sort
    switch (sortBy) {
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'capacity-high':
        result.sort((a, b) => parseFloat(b.capacity) - parseFloat(a.capacity))
        break
      case 'capacity-low':
        result.sort((a, b) => parseFloat(a.capacity) - parseFloat(b.capacity))
        break
      default:
        break
    }

    return result
  }, [products, sortBy])

  const activeFiltersCount = [
    selectedCategory !== 'all',
    selectedPower !== 'all',
    selectedBrand !== 'all'
  ].filter(Boolean).length

  const clearFilters = () => {
    setSelectedCategory('all')
    setSelectedPower('all')
    setSelectedBrand('all')
    setSearchQuery('')
  }

  const toggleFilter = (key) => {
    setExpandedFilters(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const getCategoryColor = (catId) => {
    const cat = categories.find(c => c.id === catId)
    return cat ? cat.color : 'from-gray-500 to-gray-600'
  }

  const getCategoryName = (catId) => {
    const cat = categories.find(c => c.id === catId)
    return cat ? cat.name : catId
  }

  const getPowerIcon = (power) => {
    if (power === 'Electric') return <Zap size={14} className="text-yellow-500" />
    if (power === 'Diesel') return <Fuel size={14} className="text-gray-500" />
    return <Ruler size={14} className="text-blue-500" />
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 md:pt-28">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-dark-900">
                {selectedCategory === 'all' ? 'Product Catalog' : getCategoryName(selectedCategory)}
              </h1>
              <p className="text-gray-500 mt-1">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} available
              </p>
            </div>

            {/* Search bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28 space-y-6">
              {/* Filter header */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-dark-900 flex items-center gap-2">
                  <SlidersHorizontal size={18} />
                  Filters
                </h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-brand-600 hover:text-brand-700 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleFilter('category')}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-sm text-dark-900">Category</span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${expandedFilters.category ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedFilters.category && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="category"
                            checked={selectedCategory === 'all'}
                            onChange={() => setSelectedCategory('all')}
                            className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
                          />
                          <span className={`text-sm ${selectedCategory === 'all' ? 'text-dark-900 font-medium' : 'text-gray-600 group-hover:text-dark-900'}`}>
                            All Categories
                          </span>
                        </label>
                        {categories.map((cat) => (
                          <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="radio"
                              name="category"
                              checked={selectedCategory === cat.id}
                              onChange={() => setSelectedCategory(cat.id)}
                              className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
                            />
                            <span className={`text-sm ${selectedCategory === cat.id ? 'text-dark-900 font-medium' : 'text-gray-600 group-hover:text-dark-900'}`}>
                              {cat.name}
                            </span>
                            <span className="ml-auto text-xs text-gray-400">{cat.count}</span>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Power Type Filter */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleFilter('power')}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-sm text-dark-900">Power Type</span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${expandedFilters.power ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedFilters.power && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="power"
                            checked={selectedPower === 'all'}
                            onChange={() => setSelectedPower('all')}
                            className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
                          />
                          <span className={`text-sm ${selectedPower === 'all' ? 'text-dark-900 font-medium' : 'text-gray-600 group-hover:text-dark-900'}`}>
                            All Types
                          </span>
                        </label>
                        {powerTypes.map((power) => (
                          <label key={power} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="radio"
                              name="power"
                              checked={selectedPower === power}
                              onChange={() => setSelectedPower(power)}
                              className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
                            />
                            <span className={`text-sm ${selectedPower === power ? 'text-dark-900 font-medium' : 'text-gray-600 group-hover:text-dark-900'}`}>
                              {power}
                            </span>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Brand Filter */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleFilter('brand')}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-sm text-dark-900">Brand</span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${expandedFilters.brand ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedFilters.brand && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="brand"
                            checked={selectedBrand === 'all'}
                            onChange={() => setSelectedBrand('all')}
                            className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
                          />
                          <span className={`text-sm ${selectedBrand === 'all' ? 'text-dark-900 font-medium' : 'text-gray-600 group-hover:text-dark-900'}`}>
                            All Brands
                          </span>
                        </label>
                        {brands.map((brand) => (
                          <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="radio"
                              name="brand"
                              checked={selectedBrand === brand}
                              onChange={() => setSelectedBrand(brand)}
                              className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
                            />
                            <span className={`text-sm ${selectedBrand === brand ? 'text-dark-900 font-medium' : 'text-gray-600 group-hover:text-dark-900'}`}>
                              {brand}
                            </span>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                {/* Mobile filter button */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-dark-700 hover:bg-gray-50"
                >
                  <Filter size={16} />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="w-5 h-5 bg-brand-500 text-white text-xs rounded-full flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>

                {/* Active filters tags */}
                <div className="hidden sm:flex flex-wrap gap-2">
                  {selectedCategory !== 'all' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-brand-50 text-brand-700 text-xs font-medium rounded-lg">
                      {getCategoryName(selectedCategory)}
                      <button onClick={() => setSelectedCategory('all')}><X size={12} /></button>
                    </span>
                  )}
                  {selectedPower !== 'all' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-brand-50 text-brand-700 text-xs font-medium rounded-lg">
                      {selectedPower}
                      <button onClick={() => setSelectedPower('all')}><X size={12} /></button>
                    </span>
                  )}
                  {selectedBrand !== 'all' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-brand-50 text-brand-700 text-xs font-medium rounded-lg">
                      {selectedBrand}
                      <button onClick={() => setSelectedBrand('all')}><X size={12} /></button>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-dark-700 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="name-asc">Name: A-Z</option>
                    <option value="name-desc">Name: Z-A</option>
                    <option value="capacity-high">Capacity: High to Low</option>
                    <option value="capacity-low">Capacity: Low to High</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* View toggle */}
                <div className="hidden sm:flex bg-white border border-gray-200 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-brand-50 text-brand-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <Grid3X3 size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-brand-50 text-brand-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {loading ? (
              <div className="text-center py-20 text-gray-500">Loading products...</div>
            ) : filteredProducts.length > 0 ? (
              <div className={viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                : 'space-y-4'
              }>
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, i) => (
                    <motion.div
                      key={product._id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <Link
                        to={`/product/${product._id}`}
                        className={`group block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 ${
                          viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
                        }`}
                      >
                        {/* Image */}
                        <div className={`relative overflow-hidden ${viewMode === 'list' ? 'sm:w-72 shrink-0' : 'aspect-[4/3]'}`}>
                          <img
                            src={toImageUrl(product.image)}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex flex-col gap-2">
                            {product.badge && (
                              <span className="px-3 py-1 bg-brand-500 text-white text-xs font-semibold rounded-lg shadow-lg">
                                {product.badge}
                              </span>
                            )}
                            <span className={`px-3 py-1 text-xs font-semibold rounded-lg shadow-lg ${
                              product.condition === 'New' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                            }`}>
                              {product.condition}
                            </span>
                          </div>

                          {/* Category tag */}
                          <div className="absolute bottom-3 left-3">
                            <span className={`px-3 py-1 bg-gradient-to-r ${getCategoryColor(product.category)} text-white text-xs font-medium rounded-lg shadow-lg`}>
                              {getCategoryName(product.category)}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-bold text-dark-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                              {product.name}
                            </h3>
                          </div>

                          <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
                            {product.description}
                          </p>

                          {/* Specs */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg">
                              <Tag size={12} />
                              {product.brand}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg">
                              {getPowerIcon(product.power)}
                              {product.power}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg">
                              <Ruler size={12} />
                              {product.capacity}
                            </span>
                          </div>

                          {/* Price & CTA */}
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div>
                              <span className="text-xs text-gray-400">Starting from</span>
                              <div className="text-xl font-bold text-brand-600">{product.price}</div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all">
                              View Details
                              <ArrowRight size={16} />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">{loadError || 'Try adjusting your filters or search query'}</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-5 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-bold text-lg">Filters</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 space-y-6">
                {/* Category */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">Category</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        checked={selectedCategory === 'all'}
                        onChange={() => setSelectedCategory('all')}
                        className="w-4 h-4 text-brand-600"
                      />
                      <span className="text-sm">All Categories</span>
                    </label>
                    {categories.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          checked={selectedCategory === cat.id}
                          onChange={() => setSelectedCategory(cat.id)}
                          className="w-4 h-4 text-brand-600"
                        />
                        <span className="text-sm">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Power */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">Power Type</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        checked={selectedPower === 'all'}
                        onChange={() => setSelectedPower('all')}
                        className="w-4 h-4 text-brand-600"
                      />
                      <span className="text-sm">All Types</span>
                    </label>
                    {powerTypes.map((power) => (
                      <label key={power} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          checked={selectedPower === power}
                          onChange={() => setSelectedPower(power)}
                          className="w-4 h-4 text-brand-600"
                        />
                        <span className="text-sm">{power}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Brand */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">Brand</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        checked={selectedBrand === 'all'}
                        onChange={() => setSelectedBrand('all')}
                        className="w-4 h-4 text-brand-600"
                      />
                      <span className="text-sm">All Brands</span>
                    </label>
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          checked={selectedBrand === brand}
                          onChange={() => setSelectedBrand(brand)}
                          className="w-4 h-4 text-brand-600"
                        />
                        <span className="text-sm">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-gray-200 space-y-3">
                <button
                  onClick={() => { clearFilters(); setMobileFiltersOpen(false) }}
                  className="w-full py-3 border border-gray-200 text-dark-700 font-semibold rounded-xl hover:bg-gray-50"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Catalog
