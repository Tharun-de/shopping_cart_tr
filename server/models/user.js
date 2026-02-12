const mongoose = require('mongoose')

const cartItemSchema = new mongoose.Schema(
  {
    id: String,
    title: String,
    description: String,
    image: String,
    price: Number,
    category: String,
    quantity: { type: Number, default: 1, min: 1 },
  },
  { _id: false }
)

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    // Kept for backward-compat with existing frontend logic.
    cart: { type: [cartItemSchema], default: [] },
    passwordResetToken: String,
    passwordResetExpires: Date,
  },
  { timestamps: true }
)

const User = mongoose.model('user', userSchema)

module.exports = User

