require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const connectDb = require('./config/db')
const productsRouter = require('./routes/productsRoutes')
const orderRouter = require('./routes/orderRoutes')
const authRouter = require('./routes/authRoutes')
const app = express()
const port = Number(process.env.PORT) || 3000

connectDb()

app.use(express.json())
const allowedOrigins = (process.env.ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser clients and same-origin requests without Origin header.
      if (!origin) return callback(null, true)
      if (allowedOrigins.includes(origin)) return callback(null, true)
      return callback(new Error(`CORS blocked for origin: ${origin}`))
    },
    credentials: true,
  })
)
app.use(cookieParser())

app.get('/api/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'OK' })
})

app.use("/api/auth", authRouter)
app.use("/api/orders",orderRouter)
app.use("/api/products",productsRouter)
app.use("/",productsRouter)

// Bind to all interfaces so both localhost/127.0.0.1 work (and avoids IPv6 localhost issues on Windows)
app.listen(port, () => {
  console.log(`Server listening on port ${port}`)
})