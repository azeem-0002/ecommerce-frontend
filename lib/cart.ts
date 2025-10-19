export interface CartItem {
  productId: number
  productVariantId: number
  title: string
  price: string
  size?: string
  color?: string
  quantity: number
  imageUrl?: string
}

const CART_KEY = "shopping_cart"

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  const cart = localStorage.getItem(CART_KEY)
  return cart ? JSON.parse(cart) : []
}

export function setCart(items: CartItem[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export function addToCart(item: CartItem): void {
  const cart = getCart()
  const existing = cart.find((c) => c.productVariantId === item.productVariantId)
  if (existing) {
    existing.quantity += item.quantity
  } else {
    cart.push(item)
  }
  setCart(cart)
}

export function removeFromCart(productVariantId: number): void {
  const cart = getCart()
  setCart(cart.filter((c) => c.productVariantId !== productVariantId))
}

export function updateCartQuantity(productVariantId: number, quantity: number): void {
  const cart = getCart()
  const item = cart.find((c) => c.productVariantId === productVariantId)
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productVariantId)
    } else {
      item.quantity = quantity
      setCart(cart)
    }
  }
}

export function clearCart(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(CART_KEY)
}

export function getCartTotal(): number {
  return getCart().reduce((sum, item) => sum + Number.parseFloat(item.price) * item.quantity, 0)
}
