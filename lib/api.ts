const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "https://api.example.com"

const apiCall = async (url: string, options?: RequestInit) => {
  console.log("[v0] API Call:", url)
  const res = await fetch(url, options)
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: res.statusText }))
    console.log("[v0] API Error:", error)
    throw error
  }
  return res.json()
}

// Auth
export async function adminLogin(email: string, password: string) {
  return apiCall(`${API_BASE}/api/admin/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
}

// Categories
export async function fetchCategories(page = 1, limit = 20) {
  return apiCall(`${API_BASE}/api/categories?page=${page}&limit=${limit}`)
}

export async function fetchCategoryProducts(categoryId: number, page = 1, limit = 20) {
  return apiCall(`${API_BASE}/api/categories/${categoryId}/products?page=${page}&limit=${limit}`)
}

// Products
export async function fetchProducts(
  params: {
    page?: number
    limit?: number
    q?: string
    categoryId?: number
    size?: string
    color?: string
    price_min?: number
    price_max?: number
    sort?: string
  } = {},
) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, String(value))
    }
  })
  return apiCall(`${API_BASE}/api/products?${query}`)
}

export async function fetchProduct(idOrSlug: string | number) {
  return apiCall(`${API_BASE}/api/products/${idOrSlug}`)
}

// Uploads
export async function uploadFile(file: File) {
  const form = new FormData()
  form.append("file", file)
  return apiCall(`${API_BASE}/api/uploads`, {
    method: "POST",
    body: form,
  })
}

// Orders
export async function createOrder(payload: {
  customerName: string
  customerPhone: string
  customerEmail?: string
  shippingAddress: string
  items: Array<{ productId: number; productVariantId: number; quantity: number }>
  paymentMethod: string
  paymentReference?: string
  paymentScreenshotUrl?: string
}) {
  return apiCall(`${API_BASE}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
}

export async function fetchOrderStatus(orderNumber: string, phone: string) {
  return apiCall(`${API_BASE}/api/orders/${orderNumber}/status?phone=${encodeURIComponent(phone)}`)
}

// Admin - Categories
export async function adminFetchCategories(token: string, page = 1, limit = 20) {
  return apiCall(`${API_BASE}/api/admin/categories?page=${page}&limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
}

export async function adminCreateCategory(token: string, data: { name: string; slug?: string; description?: string }) {
  return apiCall(`${API_BASE}/api/admin/categories`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

export async function adminUpdateCategory(token: string, id: number, data: any) {
  return apiCall(`${API_BASE}/api/admin/categories/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

export async function adminDeleteCategory(token: string, id: number) {
  return apiCall(`${API_BASE}/api/admin/categories/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })
}

// Admin - Products
export async function adminFetchProducts(token: string, params: any = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, String(value))
    }
  })
  return apiCall(`${API_BASE}/api/admin/products?${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
}

export async function adminCreateProduct(token: string, data: any) {
  return apiCall(`${API_BASE}/api/admin/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

export async function adminFetchProduct(token: string, id: number) {
  return apiCall(`${API_BASE}/api/admin/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
}

export async function adminUpdateProduct(token: string, id: number, data: any) {
  return apiCall(`${API_BASE}/api/admin/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

export async function adminDeleteProduct(token: string, id: number) {
  return apiCall(`${API_BASE}/api/admin/products/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })
}

// Admin - Variants
export async function adminCreateVariant(token: string, productId: number, data: any) {
  return apiCall(`${API_BASE}/api/admin/products/${productId}/variants`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

export async function adminUpdateVariant(token: string, productId: number, variantId: number, data: any) {
  return apiCall(`${API_BASE}/api/admin/products/${productId}/variants/${variantId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

export async function adminDeleteVariant(token: string, productId: number, variantId: number) {
  return apiCall(`${API_BASE}/api/admin/products/${productId}/variants/${variantId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })
}

// Admin - Images
export async function adminCreateProductImage(token: string, productId: number, data: any) {
  return apiCall(`${API_BASE}/api/admin/products/${productId}/images`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

export async function adminDeleteProductImage(token: string, productId: number, imageId: number) {
  return apiCall(`${API_BASE}/api/admin/products/${productId}/images/${imageId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })
}

// Admin - Orders
export async function adminFetchOrders(token: string, params: any = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, String(value))
    }
  })
  return apiCall(`${API_BASE}/api/admin/orders?${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
}

export async function adminFetchOrder(token: string, id: number) {
  return apiCall(`${API_BASE}/api/admin/orders/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
}

export async function adminUpdateOrder(token: string, id: number, data: any) {
  return apiCall(`${API_BASE}/api/admin/orders/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}

// Admin - Settings
export async function adminFetchSettings(token: string) {
  return apiCall(`${API_BASE}/api/admin/settings`, {
    headers: { Authorization: `Bearer ${token}` },
  })
}

export async function adminUpdateSettings(token: string, data: any) {
  return apiCall(`${API_BASE}/api/admin/settings`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  })
}
