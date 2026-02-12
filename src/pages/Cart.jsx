import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import CartItem from '../components/CartItem'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const Cart = () => {
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user)
  const items = useSelector((state) => state.cart.cart)
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const [isBuyAllOpen, setIsBuyAllOpen] = useState(false)
  const [buyAllLoading, setBuyAllLoading] = useState(false)

  const openBuyAll = () => {
    if (!items || items.length === 0) return
    if (!user) {
      toast.error('Please login to continue checkout.')
      navigate('/login?next=/checkout')
      return
    }
    setIsBuyAllOpen(true)
  }

  const confirmBuyAll = async () => {
    try {
      setBuyAllLoading(true)
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/orders/preview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        // send purchase data; backend validates against server-side cart
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (!data.success) {
        return toast.error(data.message || 'Could not proceed.')
      }

      setIsBuyAllOpen(false)
      navigate('/checkout')
    } catch (error) {
      toast.error(error.message || 'Could not proceed.')
    } finally {
      setBuyAllLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className='min-h-screen  flex items-center justify-center'>
        <div className='text-center p-8'>
          <div className='relative inline-block'>
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-7359557-6024626.png?f=webp"
              alt="empty cart"
              loading='lazy'
              className='w-80 h-80 object-contain '
            />
            <div className='absolute inset-0 bg-gradient-to-t  to-transparent rounded-lg'></div>
          </div>
          <h3 className='text-2xl font-bold mt-6 mb-2'>Your Cart is Empty</h3>
          <p className='mb-10'>Looks like you haven't added anything to your cart yet.</p>
          <Link to={"/"} className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-medium hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl'>
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen pt-20'>
      <div className='container mx-auto px-4 py-8'>
        {/* Header */}

        <h1 className='text-2xl font-bold mb-8 text-center'>Your Cart ({items.length} )</h1>

        {/* BuyALL Confirmation Modal */}
        {isBuyAllOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Confirm BuyALL"
            onClick={() => !buyAllLoading && setIsBuyAllOpen(false)}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold mb-2">Confirm purchase</h3>
              <p className="text-gray-600 mb-6">
                Total for all cart items:
                <span className="ml-2 font-semibold text-gray-900">${totalPrice.toFixed(2)}</span>
              </p>

              <div className="flex gap-3">
                <button
                  className={`flex-1 rounded-xl py-3 font-bold text-white shadow-lg transition-all ${buyAllLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
                    }`}
                  onClick={confirmBuyAll}
                  disabled={buyAllLoading}
                >
                  {buyAllLoading ? 'Processing...' : 'Yes'}
                </button>
                <button
                  className="flex-1 rounded-xl py-3 font-bold border border-gray-300 hover:bg-gray-50 disabled:opacity-60"
                  onClick={() => setIsBuyAllOpen(false)}
                  disabled={buyAllLoading}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-8 max-w-7xl mx-auto">
          {/* Cart Items */}
          <div className='flex-1 min-w-0'>
            <div className=' rounded-2xl  overflow-hidden'>
             
              <div className='space-y-4'>
                {items.map((item) => (
                  <div key={item.id}>
                    <CartItem item={item} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cart Summary */}
          <div className='w-full lg:w-96'>
            <div className=' rounded-2xl border  overflow-hidden sticky top-8'>
              <div className=' p-6'>
                <h2 className='text-2xl font-bold flex items-center'>
                
                  Order Summary
                </h2>
              </div>

              <div className='p-6 space-y-6'>
                {/* Order Details */}
                <div className='space-y-4'>
                  <div className='flex justify-between items-center p-4 bg-gray-50 rounded-xl'>
                    <span className='text-gray-600 font-medium'>Total Items</span>
                    <span className='text-xl font-bold text-gray-900 bg-white px-3 py-1 rounded-full shadow-sm'>
                      {items.length}
                    </span>
                  </div>

                  <div className='flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl border-2 border-green-200'>
                    <span className='text-gray-700 font-semibold'>Total Price</span>
                    <span className='text-2xl font-bold text-green-600'>
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Proceed to Checkout */}
                <button
                  className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300 shadow-lg hover:shadow-xl ${items.length === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white'
                    }`}
                  onClick={() => {
                    if (!user) {
                      toast.error('Please login to continue checkout.')
                      navigate('/login?next=/checkout')
                      return
                    }
                    navigate('/checkout')
                  }}
                  disabled={items.length === 0}
                >
                  <div className='flex items-center justify-center'>
                    <svg className='w-5 h-5 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' />
                    </svg>
                    Proceed to Checkout
                  </div>
                </button>

                {/* BuyALL Button */}
                <button
                  className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg hover:shadow-xl ${items.length === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                    }`}
                  onClick={openBuyAll}
                  disabled={items.length === 0}
                >
                  BuyALL
                </button>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart