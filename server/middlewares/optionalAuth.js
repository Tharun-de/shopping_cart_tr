const jwt = require('jsonwebtoken')

// Like verifyToken, but does NOT block requests when missing/invalid token.
// If token is valid, it attaches req.id and req.user.
const optionalAuth = (req, _res, next) => {
  try {
    const cookieToken = req.cookies?.token
    const header = req.headers?.authorization
    const bearerToken = typeof header === 'string' && header.startsWith('Bearer ') ? header.slice('Bearer '.length).trim() : null
    const token = cookieToken || bearerToken

    if (!token) return next()

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (decoded?.id) req.id = decoded.id
    req.user = decoded
    return next()
  } catch {
    return next()
  }
}

module.exports = optionalAuth

