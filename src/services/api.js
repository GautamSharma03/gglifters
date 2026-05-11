const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const parseResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

export const getCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/api/categories`);
  return parseResponse(response);
};

export const getProducts = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.category && filters.category !== 'all') params.set('category', filters.category);
  if (filters.power && filters.power !== 'all') params.set('power', filters.power);
  if (filters.brand && filters.brand !== 'all') params.set('brand', filters.brand);
  if (filters.search && filters.search.trim()) params.set('search', filters.search.trim());

  const query = params.toString() ? `?${params.toString()}` : '';
  const response = await fetch(`${API_BASE_URL}/api/products${query}`);
  return parseResponse(response);
};

export const getProductById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
  return parseResponse(response);
};

export const getHomePageData = async () => {
  const response = await fetch(`${API_BASE_URL}/api/get-home-page-data`);
  return parseResponse(response);
};

export const loginAdmin = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
};

export const getAdminRegistrationStatus = async () => {
  const response = await fetch(`${API_BASE_URL}/api/admin/registration-status`);
  return parseResponse(response);
};

export const registerAdmin = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
};

export const createProduct = async (formData, token) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/products`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  return parseResponse(response);
};

export const updateProduct = async (id, formData, token) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/products/${id}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  return parseResponse(response);
};

export const deleteProduct = async (id, token) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/products/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return parseResponse(response);
};

export const createCategory = async (payload, token) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/categories`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
};

export const getAdminCategories = async (token) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/categories`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return parseResponse(response);
};

export const updateCategory = async (id, payload, token) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/categories/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
};

export const deleteCategory = async (id, token) => {
  const response = await fetch(`${API_BASE_URL}/api/admin/categories/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return parseResponse(response);
};

export const toImageUrl = (imagePath) => {
  if (!imagePath) return '';
  if (imagePath.startsWith('http')) return imagePath;
  return `${API_BASE_URL}${imagePath}`;
};
