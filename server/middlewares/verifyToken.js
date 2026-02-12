const jwt = require('jsonwebtoken')
const verifyToken = (req,res,next) =>{
    try{
       

        const cookieToken = req.cookies?.token
        const header = req.headers?.authorization
        const bearerToken = typeof header === 'string' && header.startsWith('Bearer ') ? header.slice('Bearer '.length).trim() : null
        const token = cookieToken || bearerToken

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Token missing."
            })
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        if(!decoded){
            return res.status(401).json({
                success:false,
                message:"Unauthorized."
            })
        }
        req.id = decoded.id
        req.user = decoded
        next()

    }catch(error){
        return res.status(401).json({
            success:false,
            message:"Unauthorized."
        })
    }
}

module.exports = verifyToken