const express = require('express')
const { addToCart,removeFromCart, incrementQuantity, decrementQuantity, clearCart} = require('../controllers/cartController')
const cartRouter = express.Router()


// MongoDB-backed cart APIs removed; cart is handled locally on frontend.
cartRouter.post("/add", addToCart)
cartRouter.delete("/remove/:id", removeFromCart)
cartRouter.post("/increment/:id", incrementQuantity)
cartRouter.post("/decrement/:id", decrementQuantity)
cartRouter.get("/clear", clearCart)


module.exports = cartRouter