// src/api/auth.js

import apiClient from './client';

export const authAPI = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (credentials) => apiClient.post('/auth/login', credentials),
};

export const productsAPI = {
  getAll: (params = {}) => apiClient.get('/products', { params }),
  getById: (id) => apiClient.get(`/products/${id}`),
};

export const cartAPI = {
  get: () => apiClient.get('/cart'),
  add: (product_id, quantity = 1) => apiClient.post('/cart/items', { product_id, quantity }),
  update: (productId, quantity) => apiClient.put(`/cart/items/${productId}`, { quantity }),
  remove: (productId) => apiClient.delete(`/cart/items/${productId}`),
  clear: () => apiClient.delete('/cart'),
};

export const ordersAPI = {
  create: (orderData) => apiClient.post('/orders', orderData),
  getMyOrders: () => apiClient.get('/orders/my-orders'),
  getById: (id) => apiClient.get(`/orders/${id}`),
};