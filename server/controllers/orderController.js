const mongoose = require('mongoose')
const Order = require('../models/order')

const isNonEmptyString = (v) => typeof v === 'string' && v.trim().length > 0

const normalizeItems = (items) => {
  if (!Array.isArray(items)) return []
  return items.map((i) => ({
    id: i?.id,
    title: typeof i?.title === 'string' ? i.title : '',
    description: typeof i?.description === 'string' ? i.description : '',
    image: typeof i?.image === 'string' ? i.image : '',
    price: Number(i?.price),
    category: typeof i?.category === 'string' ? i.category : '',
    quantity: Number(i?.quantity || 1),
  }))
}

const validateItems = (items) => {
  const normalized = normalizeItems(items)
  const hasInvalid = normalized.some(
    (i) => !isNonEmptyString(i.title) || !Number.isFinite(i.price) || i.price <= 0 || !Number.isFinite(i.quantity) || i.quantity < 1
  )
  if (hasInvalid) return { items: [], total: 0, invalid: true }
  const filtered = normalized.filter((i) => isNonEmptyString(i.title))
  const total = filtered.reduce((sum, i) => sum + i.price * i.quantity, 0)
  return { items: filtered, total, invalid: false }
}

// Used by BuyALL confirmation to validate server-side cart before proceeding.
const previewOrder = async (req, res) => {
  try {
    const { items, total, invalid } = validateItems(req.body?.items)

    if (invalid) {
      return res.status(400).json({ success: false, message: 'Cart contains invalid items.' })
    }
    if (items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty.' })
    }

    return res.status(200).json({
      success: true,
      message: 'Cart validated.',
      itemCount: items.length,
      total,
    })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message })
  }
}

const placeCodOrder = async (req, res) => {
  try {
    const { name, email, phone, items: rawItems } = req.body || {}

    if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and phone are required.',
      })
    }

    const { items, total, invalid } = validateItems(rawItems)
    if (invalid) {
      return res.status(400).json({ success: false, message: 'Cart contains invalid items.' })
    }
    if (items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty.' })
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Start local MongoDB and try again.',
      })
    }

    const order = await Order.create({
      user: req.id || null,
      customer: { name: name.trim(), email: email.trim(), phone: phone.trim() },
      paymentMethod: 'COD',
      status: 'PLACED',
      items,
      total,
    })

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      orderId: order._id,
      total,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

const getMyOrders = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Start local MongoDB and try again.',
      })
    }

    const orders = await Order.find({ user: req.id }).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      data: orders,
    })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { previewOrder, placeCodOrder, getMyOrders }

