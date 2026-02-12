import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { setCart } from '../app/slices/cartSlice'
import getUserFromServer from '../helpers/getUserFromServer'
import { setUser } from '../app/slices/authSlice'

const Checkout = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const items = useSelector((state) => state.cart.cart)

  const totalPrice = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [items])

  const [paymentMethod] = useState('COD')
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    const ensureAuth = async () => {
      if (user) return
      try {
        const data = await getUserFromServer()
        if (data?.success && data.user) {
          dispatch(setUser(data.user))
          return
        }
      } catch {
        // ignore
      }
      if (!cancelled) {
        toast.error('Please login to continue checkout.')
        navigate('/login?next=/checkout')
      }
    }
    ensureAuth()
    return () => {
      cancelled = true
    }
  }, [user, navigate])

  const placeOrder = async () => {
    try {
      if (!name.trim() || !email.trim() || !phone.trim()) {
        return toast.error('Please enter name, email, and phone number.')
      }
      if (!items || items.length === 0) {
        return toast.error('Your cart is empty.')
      }

      setLoading(true)
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/orders/cod`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name, email, phone, items }),
      })
      const data = await res.json()

      if (data.success) {
        toast.success(data.message || 'Order placed.')
        dispatch(setCart([]))
        navigate(`/success?orderId=${data.orderId}`)
      } else {
        toast.error(data.message || 'Order failed.')
      }
    } catch (error) {
      toast.error(error.message || 'Order failed.')
    } finally {
      setLoading(false)
    }
  }

  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl border p-6 text-center">
          <h2 className="text-xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add items to your cart first.</p>
          <Link to="/products" className="inline-block px-6 py-3 rounded-xl bg-green-600 text-white font-bold">
            Browse products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Link to="/cart" className="text-blue-600 hover:underline">
            ← Back to cart
          </Link>
        </div>

        <h1 className="text-2xl font-bold mb-8">Checkout</h1>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border p-6">
            <h2 className="text-xl font-bold mb-4">Delivery details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Phone number</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="e.g. 9876543210"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border p-6">
            <h2 className="text-xl font-bold mb-4">Payment</h2>
            <div className="p-4 rounded-xl bg-gray-50 border mb-6">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Method</span>
                <span className="font-bold">{paymentMethod === 'COD' ? 'Cash on Delivery' : paymentMethod}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Pay when your order arrives.</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-200">
                <span className="font-semibold text-gray-700">Total</span>
                <span className="text-2xl font-bold text-green-700">${totalPrice.toFixed(2)}</span>
              </div>

              <button
                onClick={placeOrder}
                disabled={loading}
                className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300 shadow-lg hover:shadow-xl ${loading
                    ? 'bg-gray-400 cursor-not-allowed text-white'
                    : 'bg-gradient-to-r from-green-600 to-teal-700 hover:from-green-700 hover:to-teal-800 text-white'
                  }`}
              >
                {loading ? 'Placing order...' : 'Place Order'}
              </button>

              <p className="text-xs text-gray-500">
                By placing an order you agree this is a cash-on-delivery purchase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout

