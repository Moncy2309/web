export const metadata = {
  title: "FAQ - PETWORTH",
  description: "Frequently asked questions about PETWORTH",
}

export default function FaqPage() {
  return (
    <main className="py-20 bg-white">
      <div className="max-w-[1600px] mx-auto px-6">
        <h1 className="text-4xl font-serif font-bold text-navy mb-12">
          "FAQ"
        </h1>

        {/* Orders Category */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-navy mb-6">Orders</h2>
          <div className="space-y-4">
            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                How do I place an order?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Browse our collection, select the products you'd like, and add them to your cart. Proceed to checkout to complete your order.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                Can I change my order?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Contact our support team within 24 hours of placing your order. Changes may be possible depending on order status.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                How can I contact support?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Email support@petworth.com or use the contact form on our website. Our team is available Monday-Friday, 9am-5pm.
              </p>
            </details>
          </div>
        </div>

        {/* Shipping Category */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-navy mb-6">Shipping</h2>
          <div className="space-y-4">
            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                Where does PETWORTH ship?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                We ship to the USA, UK, Canada, and Australia. Additional regions coming soon.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                How can I track my order?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Once your order ships, you'll receive a tracking number via email. You can also check your order status in your account.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                How long does delivery take?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Delivery times vary by region: USA 3-5 business days, UK 5-7 business days, Canada 7-10 business days, Australia 10-14 business days.
              </p>
            </details>
          </div>
        </div>

        {/* Returns Category */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-navy mb-6">Returns</h2>
          <div className="space-y-4">
            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                What is the return policy?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                You can return unworn/unused items within 30 days of delivery for a full refund. Items must be in original packaging.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                What should I do if an order arrives damaged?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Contact support@petworth.com within 48 hours of delivery with photos of the damaged item. We'll arrange a replacement or refund.
              </p>
            </details>
          </div>
        </div>

        {/* Products Category */}
        <div>
          <h2 className="text-2xl font-medium text-navy mb-6">Products</h2>
          <div className="space-y-4">
            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                How do I choose the right product?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Each product page includes detailed descriptions, size guides, and pet type recommendations. Filter by your pet's size and needs.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-navy transition-colors hover:text-navy/90">
                Where can I find product information?
              </summary>
              <p className="text-charcoal/70 mt-3 line-clamp-2">
                Full product specifications, materials, and care instructions are available on each product page under "Details."
              </p>
            </details>
          </div>
        </div>
      </div>
    </main>
  )
}