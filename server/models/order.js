const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema(
  {
    id: String,
    title: { type: String, required: true },
    description: String,
    image: String,
    price: { type: Number, required: true },
    category: String,
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'user', default: null },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
    },
    paymentMethod: { type: String, enum: ['COD'], default: 'COD' },
    status: { type: String, enum: ['PLACED', 'CANCELLED', 'DELIVERED'], default: 'PLACED' },
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true },
  },
  { timestamps: true }
)

const Order = mongoose.model('order', orderSchema)

module.exports = Order

