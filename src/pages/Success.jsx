import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Success = ({ getUser }) => {
  const navigate = useNavigate()
  const { search } = useLocation()
  const orderId = new URLSearchParams(search).get('orderId')

  useEffect(() => {
    // backend clears cart when order is placed; refresh user/cart state
    if (typeof getUser === 'function') getUser()
  }, [])

  return (
    <div className='h-screen w-full flex items-center justify-center px-4'>
      <div className="max-w-md w-full rounded-2xl border p-6 text-center">
        <h2 className='text-2xl font-bold text-green-600 mb-2'>Order placed successfully</h2>
        {orderId && (
          <p className="text-sm text-gray-600 mb-6">
            Order ID: <span className="font-mono">{orderId}</span>
          </p>
        )}
        <button
          className="w-full rounded-xl py-3 font-bold bg-blue-600 text-white"
          onClick={() => navigate('/products')}
        >
          Continue shopping
        </button>
      </div>
    </div>
  )
}

export default Success
