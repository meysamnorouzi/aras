// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

// Default headers
const getDefaultHeaders = (): Record<string, string> => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`
})

// Generic request function
const request = async (endpoint: string, options: RequestInit = {}): Promise<any> => {
  const url = `${API_BASE_URL}${endpoint}`
  const config: RequestInit = {
    headers: getDefaultHeaders(),
    ...options
  }

  try {
    const response = await fetch(url, config)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('API request failed:', error)
    throw error
  }
}

// API methods
export const api = {
  // GET request
  get: (endpoint: string) => request(endpoint),
  
  // POST request
  post: (endpoint: string, data: any) => request(endpoint, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  
  // PUT request
  put: (endpoint: string, data: any) => request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  
  // DELETE request
  delete: (endpoint: string) => request(endpoint, {
    method: 'DELETE'
  }),
  
  // PATCH request
  patch: (endpoint: string, data: any) => request(endpoint, {
    method: 'PATCH',
    body: JSON.stringify(data)
  })
}

// User data interface
export interface User {
  id: string
  name: string
  email: string
  role: string
  status: string
  createdAt: string
  updatedAt: string
}

// Product data interface
export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  status: string
  createdAt: string
  updatedAt: string
}

// Auth credentials interface
export interface AuthCredentials {
  email: string
  password: string
}

// User registration interface
export interface UserRegistration {
  name: string
  email: string
  password: string
  confirmPassword: string
}

// Specific API endpoints
export const userService = {
  getUsers: (params: Record<string, any> = {}) => api.get('/users' + new URLSearchParams(params)),
  getUser: (id: string) => api.get(`/users/${id}`),
  createUser: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => api.post('/users', userData),
  updateUser: (id: string, userData: Partial<User>) => api.put(`/users/${id}`, userData),
  deleteUser: (id: string) => api.delete(`/users/${id}`)
}

export const productService = {
  getProducts: (params: Record<string, any> = {}) => api.get('/products' + new URLSearchParams(params)),
  getProduct: (id: string) => api.get(`/products/${id}`),
  createProduct: (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => api.post('/products', productData),
  updateProduct: (id: string, productData: Partial<Product>) => api.put(`/products/${id}`, productData),
  deleteProduct: (id: string) => api.delete(`/products/${id}`)
}

export const authService = {
  login: (credentials: AuthCredentials) => api.post('/auth/login', credentials),
  register: (userData: UserRegistration) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout', {}),
  refreshToken: () => api.post('/auth/refresh', {}),
  getProfile: () => api.get('/auth/profile')
}

export const analyticsService = {
  getDashboardStats: () => api.get('/analytics/dashboard'),
  getUserStats: (params: Record<string, any> = {}) => api.get('/analytics/users' + new URLSearchParams(params)),
  getProductStats: (params: Record<string, any> = {}) => api.get('/analytics/products' + new URLSearchParams(params))
}
