const express = require('express')
const { previewOrder, placeCodOrder, getMyOrders } = require('../controllers/orderController')
const verifyToken = require('../middlewares/verifyToken')
const optionalAuth = require('../middlewares/optionalAuth')

const orderRouter = express.Router()

// Guest checkout routes
orderRouter.post('/preview', previewOrder)
// Can be used by guests OR logged-in users (when logged in it will be linked to user)
orderRouter.post('/cod', optionalAuth, placeCodOrder)

// Authenticated user routes
orderRouter.get('/my', verifyToken, getMyOrders)

module.exports = orderRouter

