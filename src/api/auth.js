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
  add: (productId, quantity = 1) => apiClient.post('/cart/items', { productId, quantity }),
  update: (itemId, quantity) => apiClient.put(`/cart/items/${itemId}`, { quantity }),
  remove: (itemId) => apiClient.delete(`/cart/items/${itemId}`),
  clear: () => apiClient.delete('/cart'),
};

export const ordersAPI = {
  create: (orderData) => apiClient.post('/orders', orderData),
  getMyOrders: () => apiClient.get('/orders/my-orders'),
  getById: (id) => apiClient.get(`/orders/${id}`),
};