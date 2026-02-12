const express = require('express')
const {
    getAll,
    getById,
    create,
    update,
    deleteItem,
    search,
    DashboardLoading,
    getByCategory,
    getFeatured,
    getByPriceRange,
    getReviews,
    addReview,
    getStats
} = require('../controllers/productsController')
const verifyToken = require('../middlewares/verifyToken')
const authorizeRoles = require('../middlewares/authorizeRoles')
const productsRouter = express.Router()

productsRouter.get("/", (req, res) => {
    res.send('Hello World!')
})

productsRouter.get("/list", getAll)
productsRouter.get("/search", search)
productsRouter.get("/featured", getFeatured)
productsRouter.get("/stats", getStats)
productsRouter.get("/category/:category", getByCategory)
productsRouter.get("/price-range", getByPriceRange)
productsRouter.get("/blink-dash", DashboardLoading)
productsRouter.get("/:id", getById)
productsRouter.get("/:id/reviews", getReviews)
productsRouter.post("/", verifyToken, authorizeRoles('admin'), create)
productsRouter.put("/:id", verifyToken, authorizeRoles('admin'), update)
productsRouter.delete("/:id", verifyToken, authorizeRoles('admin'), deleteItem)
productsRouter.post("/:id/reviews", verifyToken, addReview)

module.exports = productsRouter
