import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">Store</h3>
            <p className="text-muted-foreground text-sm">Premium products delivered to your door.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/category" className="hover:text-foreground">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/category" className="hover:text-foreground">
                  Categories
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/order/status" className="hover:text-foreground">
                  Track Order
                </Link>
              </li>
              <li>
                <a href="mailto:support@store.com" className="hover:text-foreground">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Admin</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/admin/login" className="hover:text-foreground">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
