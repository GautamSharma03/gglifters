import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  createCategory,
  createProduct,
  deleteCategory,
  deleteProduct,
  getAdminCategories,
  getProducts,
  toImageUrl,
  updateCategory,
  updateProduct,
} from '../services/api';
import { clearStoredAdmin, getStoredAdmin } from '../services/auth';

const initialForm = {
  name: '',
  category: 'forklifts',
  brand: '',
  capacity: '',
  liftHeight: '',
  power: '',
  price: '',
  badge: '',
  condition: 'New',
  description: '',
  features: '',
  image: null,
};

const initialCategoryForm = {
  id: '',
  name: '',
  icon: '',
  description: '',
  image: '',
  color: 'from-gray-500 to-gray-600',
};

function AdminDashboard() {
  const navigate = useNavigate();
  const admin = getStoredAdmin();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingCategory, setSavingCategory] = useState(false);
  const [error, setError] = useState('');
  const [editingProductId, setEditingProductId] = useState('');
  const [editingCategoryId, setEditingCategoryId] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [form, setForm] = useState(initialForm);
  const [categoryForm, setCategoryForm] = useState(initialCategoryForm);

  const editingProduct = useMemo(
    () => products.find((product) => product._id === editingProductId),
    [products, editingProductId]
  );

  const editingCategory = useMemo(
    () => categories.find((category) => category.id === editingCategoryId),
    [categories, editingCategoryId]
  );

  const filteredProducts = useMemo(() => {
    const query = productSearch.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) =>
      [product.name, product.brand, product.category]
        .filter(Boolean)
        .some((item) => item.toLowerCase().includes(query))
    );
  }, [products, productSearch]);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  const loadCategories = async () => {
    if (!admin?.token) return;
    try {
      const data = await getAdminCategories(admin.token);
      setCategories(data);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    setError('');
    await Promise.all([loadProducts(), loadCategories()]);
    setLoading(false);
  };

  useEffect(() => {
    if (!admin?.token) {
      navigate('/admin/login', { replace: true });
      return;
    }
  }, [admin?.token, navigate]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    if (!editingProduct) {
      setForm(initialForm);
      return;
    }

    setForm({
      name: editingProduct.name || '',
      category: editingProduct.category || 'forklifts',
      brand: editingProduct.brand || '',
      capacity: editingProduct.capacity || '',
      liftHeight: editingProduct.liftHeight || '',
      power: editingProduct.power || '',
      price: editingProduct.price || '',
      badge: editingProduct.badge || '',
      condition: editingProduct.condition || 'New',
      description: editingProduct.description || '',
      features: (editingProduct.features || []).join(', '),
      image: null,
    });
  }, [editingProduct]);

  useEffect(() => {
    if (!editingCategory) {
      setCategoryForm(initialCategoryForm);
      return;
    }

    setCategoryForm({
      id: editingCategory.id || '',
      name: editingCategory.name || '',
      icon: editingCategory.icon || '',
      description: editingCategory.description || '',
      image: editingCategory.image || '',
      color: editingCategory.color || 'from-gray-500 to-gray-600',
    });
  }, [editingCategory]);

  const handleLogout = () => {
    clearStoredAdmin();
    navigate('/admin/login', { replace: true });
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    if (!admin?.token) return;

    setSaving(true);
    setError('');
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === 'image') {
          if (value) formData.append('image', value);
          return;
        }
        formData.append(key, value);
      });

      if (editingProductId) {
        await updateProduct(editingProductId, formData, admin.token);
      } else {
        await createProduct(formData, admin.token);
      }

      setEditingProductId('');
      setForm(initialForm);
      await loadProducts();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!admin?.token) return;
    if (!window.confirm('Delete this product?')) return;

    setError('');
    try {
      await deleteProduct(id, admin.token);
      if (editingProductId === id) {
        setEditingProductId('');
        setForm(initialForm);
      }
      await loadProducts();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const handleCategorySubmit = async (event) => {
    event.preventDefault();
    if (!admin?.token) return;

    setSavingCategory(true);
    setError('');
    try {
      if (editingCategoryId) {
        await updateCategory(editingCategoryId, categoryForm, admin.token);
      } else {
        await createCategory(categoryForm, admin.token);
      }

      setEditingCategoryId('');
      setCategoryForm(initialCategoryForm);
      await loadCategories();
    } catch (categoryError) {
      setError(categoryError.message);
    } finally {
      setSavingCategory(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!admin?.token) return;
    if (!window.confirm('Delete this category?')) return;

    setError('');
    try {
      await deleteCategory(id, admin.token);
      if (editingCategoryId === id) {
        setEditingCategoryId('');
        setCategoryForm(initialCategoryForm);
      }
      await loadCategories();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-dark-900">Admin Product & Category Manager</h1>
            <p className="text-gray-500 text-sm">Manage live catalog products, categories, and homepage content data.</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg border border-gray-300 text-dark-700 hover:bg-white"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm p-3">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 p-4 h-fit">
            <h2 className="font-semibold text-dark-900 mb-4">
              {editingProductId ? 'Edit Product' : 'Add Product'}
            </h2>
            <form onSubmit={handleFormSubmit} className="space-y-3">
              {['name', 'brand', 'capacity', 'liftHeight', 'power', 'price', 'badge'].map((field) => (
                <input
                  key={field}
                  placeholder={field}
                  value={form[field]}
                  onChange={(event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              ))}
              <select
                value={form.category}
                onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                {categories.length === 0 && <option value="forklifts">forklifts</option>}
                {categories.map((category) => (
                  <option key={category._id || category.id} value={category.id}>{category.id}</option>
                ))}
              </select>
              <select
                value={form.condition}
                onChange={(event) => setForm((prev) => ({ ...prev, condition: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="New">New</option>
                <option value="Used">Used</option>
                <option value="Refurbished">Refurbished</option>
              </select>
              <textarea
                placeholder="description"
                value={form.description}
                onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                rows={3}
              />
              <textarea
                placeholder="features (comma separated)"
                value={form.features}
                onChange={(event) => setForm((prev) => ({ ...prev, features: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                rows={2}
              />
              <input
                type="file"
                accept="image/*"
                onChange={(event) => setForm((prev) => ({ ...prev, image: event.target.files?.[0] || null }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-brand-600 text-white rounded-lg py-2.5 text-sm font-semibold hover:bg-brand-700 disabled:opacity-70"
                >
                  {saving ? 'Saving...' : editingProductId ? 'Update Product' : 'Create Product'}
                </button>
                {editingProductId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId('');
                      setForm(initialForm);
                    }}
                    className="px-3 rounded-lg border border-gray-300 text-sm"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-semibold text-dark-900">Products</h2>
              <input
                value={productSearch}
                onChange={(event) => setProductSearch(event.target.value)}
                placeholder="Search products..."
                className="w-56 border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            {loading ? (
              <p className="text-sm text-gray-500">Loading products...</p>
            ) : filteredProducts.length === 0 ? (
              <p className="text-sm text-gray-500">No products found.</p>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    className="border border-gray-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={toImageUrl(product.image)}
                        alt={product.name}
                        className="w-16 h-16 rounded-lg object-cover bg-gray-100"
                      />
                      <div>
                        <p className="font-medium text-dark-900">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.category} | {product.brand || 'No brand'}</p>
                        <p className="text-xs text-gray-500">{product.price || 'No price'} | {product.condition || 'New'}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingProductId(product._id)}
                        className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="px-3 py-1.5 text-sm rounded-lg border border-red-300 text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 p-4 h-fit">
            <h2 className="font-semibold text-dark-900 mb-4">
              {editingCategoryId ? 'Edit Category' : 'Add Category'}
            </h2>
            <form onSubmit={handleCategorySubmit} className="space-y-3">
              <input
                placeholder="id (slug) optional"
                value={categoryForm.id}
                onChange={(event) => setCategoryForm((prev) => ({ ...prev, id: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                disabled={Boolean(editingCategoryId)}
              />
              <input
                placeholder="name"
                value={categoryForm.name}
                onChange={(event) => setCategoryForm((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                required
              />
              <input
                placeholder="icon"
                value={categoryForm.icon}
                onChange={(event) => setCategoryForm((prev) => ({ ...prev, icon: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                placeholder="color (tailwind gradient)"
                value={categoryForm.color}
                onChange={(event) => setCategoryForm((prev) => ({ ...prev, color: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                placeholder="image url"
                value={categoryForm.image}
                onChange={(event) => setCategoryForm((prev) => ({ ...prev, image: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <textarea
                placeholder="description"
                value={categoryForm.description}
                onChange={(event) => setCategoryForm((prev) => ({ ...prev, description: event.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                rows={3}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="flex-1 bg-brand-600 text-white rounded-lg py-2.5 text-sm font-semibold hover:bg-brand-700 disabled:opacity-70"
                >
                  {savingCategory ? 'Saving...' : editingCategoryId ? 'Update Category' : 'Create Category'}
                </button>
                {editingCategoryId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategoryId('');
                      setCategoryForm(initialCategoryForm);
                    }}
                    className="px-3 rounded-lg border border-gray-300 text-sm"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="font-semibold text-dark-900 mb-4">Categories</h2>
            {categories.length === 0 ? (
              <p className="text-sm text-gray-500">No categories found.</p>
            ) : (
              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category._id || category.id}
                    className="border border-gray-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-medium text-dark-900">{category.name}</p>
                      <p className="text-xs text-gray-500">{category.id}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingCategoryId(category.id)}
                        className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="px-3 py-1.5 text-sm rounded-lg border border-red-300 text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
