
import { Link } from 'react-router'
import { useCartStore } from '../features/cart/store/cartStore'

function CartPage() {
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">Your Shopping Cart</h1>

        <p className="mt-4 text-gray-500">
          Your cart is currently empty.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-block bg-brand-black px-6 py-3 text-white"
        >
          Continue Shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Shopping Cart</h1>

      <p className="mt-2 text-gray-500">
        {totalItems} items in your cart
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex gap-4 border-b border-gray-200 pb-6"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-36 w-28 object-cover"
              />

              <div className="flex-1 space-y-2">
                <Link
                  to={`/products/${item.slug}`}
                  className="font-semibold hover:underline"
                >
                  {item.name}
                </Link>

                <p className="text-sm text-gray-500">
                  Color: {item.colorName}
                </p>

                <p className="text-sm text-gray-500">
                  Size: {item.size}
                </p>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    className="h-8 w-8 border disabled:opacity-30"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    disabled={item.quantity >= item.stock}
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    className="h-8 w-8 border disabled:opacity-30"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit border border-gray-200 p-6">
          <h2 className="text-xl font-semibold">Order Summary</h2>

          <div className="mt-6 flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 font-bold">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Shipping is calculated at checkout.
          </p>

          <Link
            to="/checkout"
            className="mt-6 block bg-brand-black py-3 text-center text-white hover:bg-gray-800"
          >
            Checkout
          </Link>
        </aside>
      </div>
    </section>
  )
}

export default CartPage
