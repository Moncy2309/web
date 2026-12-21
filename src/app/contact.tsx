import * as React from "react"

export const metadata = {
  title: "Contact PETWORTH",
  description: "Contact PETWORTH - Get in touch with us",
}

export default function ContactPage() {
  const [formState, setFormState] = React.useState({
    errors: {} as Record<string, string>,
    success: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors: Record<string, string> = {}

    // Name validation
    const nameInput = e.target.querySelector('input[name="name"]') as HTMLInputElement
    if (!nameInput?.value.trim()) {
      errors.name = "Name is required"
    }

    // Email validation
    const emailInput = e.target.querySelector('input[name="email"]') as HTMLInputElement
    if (!emailInput?.value.trim()) {
      errors.email = "Email is required"
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())
    ) {
      errors.email = "Valid email required"
    }

    // Message validation
    const messageInput = e.target.querySelector('textarea[name="message"]') as HTMLTextAreaElement
    if (!messageInput?.value.trim()) {
      errors.message = "Message is required"
    }

    setFormState({ errors, success: false })

    if (Object.keys(errors).length === 0) {
      setFormState({ errors, success: true })
      setTimeout(() => {
        setFormState({ errors: {}, success: false })
      }, 3000)
    }
  }

  return (
    <main className="py-20 bg-white">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="max-w-md mx-auto">
          <h1 className="text-4xl font-serif font-bold text-navy mb-8">
            "Contact PETWORTH"
          </h1>

          {formState.success && (
            <div className="bg-navy text-white p-6 rounded-xl mb-8">
              <p className="text-white">Thank you! Your message has been received.</p>
              <p className="text-white/60 small">We'll get back to you within 2 business days.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm text-charcoal mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                className={`w-full rounded border border-charcoal/10 px-4 py-3 bg-white/5 text-white focus:outline-none focus:border-navy transition-colors`}
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-charcoal mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                className={`w-full rounded border border-charcoal/10 px-4 py-3 bg-white/5 text-white focus:outline-none focus:border-navy transition-colors`}
                placeholder="you@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="order-number" className="block text-sm text-charcoal mb-2">
                Order Number (optional)
              </label>
              <input
                id="order-number"
                type="text"
                name="order-number"
                className={`w-full rounded border border-charcoal/10 px-4 py-3 bg-white/5 focus:outline-none focus:border-navy transition-colors`}
                placeholder="ORD-123456"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-charcoal mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={3}
                name="message"
                className={`w-full rounded border border-charcoal/10 px-4 py-3 bg-white/5 text-white focus:outline-none focus:border-navy transition-colors`}
                placeholder="Tell us how we can help..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-navy text-white px-6 py-3 rounded text-sm font-medium transition-colors hover:bg-navy/90"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}