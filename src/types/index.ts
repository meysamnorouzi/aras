// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator'
} as const

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES]

// Navigation items
export interface NavigationItem {
  id: string
  name: string
  path: string
  icon: string
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { id: 'dashboard', name: 'Dashboard', path: '/', icon: 'dashboard' },
  { id: 'users', name: 'Users', path: '/users', icon: 'users' },
  { id: 'products', name: 'Products', path: '/products', icon: 'products' },
  { id: 'analytics', name: 'Analytics', path: '/analytics', icon: 'analytics' },
  { id: 'settings', name: 'Settings', path: '/settings', icon: 'settings' }
]

// Status types
export const STATUS_TYPES = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
  SUSPENDED: 'suspended'
} as const

export type StatusType = typeof STATUS_TYPES[keyof typeof STATUS_TYPES]

// Theme options
export const THEME_OPTIONS = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
} as const

export type ThemeOption = typeof THEME_OPTIONS[keyof typeof THEME_OPTIONS]

// API endpoints
export const API_ENDPOINTS = {
  USERS: '/api/users',
  PRODUCTS: '/api/products',
  AUTH: '/api/auth',
  ANALYTICS: '/api/analytics'
} as const

// Local storage keys
export const STORAGE_KEYS = {
  THEME: 'theme',
  USER_PREFERENCES: 'userPreferences',
  AUTH_TOKEN: 'authToken'
} as const

// Pagination defaults
export const PAGINATION_DEFAULTS = {
  PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100
} as const

// Validation rules
export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 8,
  USERNAME_MIN_LENGTH: 3,
  EMAIL_MAX_LENGTH: 254
} as const
