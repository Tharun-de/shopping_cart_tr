import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const MyOrders = () => {
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    const loadOrders = async () => {
      try {
        setLoading(true)
        setError('')

        const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/orders/my`, {
          credentials: 'include',
        })
        const data = await res.json()

        if (res.status === 401) {
          toast.error('Please login to view your orders.')
          navigate('/login?next=/my-orders')
          return
        }

        if (!res.ok || !data?.success) {
          throw new Error(data?.message || 'Could not load orders.')
        }

        if (!cancelled) {
          setOrders(Array.isArray(data.data) ? data.data : [])
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Could not load orders.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadOrders()
    return () => {
      cancelled = true
    }
  }, [navigate])

  if (loading) {
    return (
      <div className="min-h-screen pt-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">My Orders</h1>
          <p>Loading your orders...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen pt-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">My Orders</h1>
          <div className="rounded-xl border p-5">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              className="px-4 py-2 rounded-lg bg-blue-600 text-white"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen pt-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">My Orders</h1>
          <div className="rounded-xl border p-6">
            <p className="mb-4">You have not placed any orders yet.</p>
            <Link to="/products" className="inline-block px-4 py-2 rounded-lg bg-green-600 text-white">
              Start shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">My Orders</h1>

        <div className="space-y-4">
          {orders.map((order) => {
            const itemCount = Array.isArray(order.items) ? order.items.reduce((sum, i) => sum + (Number(i.quantity) || 0), 0) : 0
            return (
              <div key={order._id} className="rounded-2xl border p-5">
                <div className="flex flex-wrap gap-3 justify-between mb-3">
                  <p className="text-sm">
                    Order ID:{' '}
                    <span className="font-mono font-semibold">{order._id}</span>
                  </p>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                    {order.status || 'PLACED'}
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 text-sm mb-4">
                  <p>
                    <span className="font-semibold">Date:</span>{' '}
                    {order.createdAt ? new Date(order.createdAt).toLocaleString() : '-'}
                  </p>
                  <p>
                    <span className="font-semibold">Items:</span> {itemCount}
                  </p>
                  <p>
                    <span className="font-semibold">Total:</span> ${Number(order.total || 0).toFixed(2)}
                  </p>
                </div>

                <div className="space-y-2">
                  {(order.items || []).slice(0, 3).map((item, idx) => (
                    <div key={`${order._id}-${idx}`} className="flex justify-between text-sm">
                      <span>{item.title} x {item.quantity}</span>
                      <span>${(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</span>
                    </div>
                  ))}
                  {(order.items || []).length > 3 && (
                    <p className="text-xs text-gray-500">+ {(order.items || []).length - 3} more item(s)</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default MyOrders

