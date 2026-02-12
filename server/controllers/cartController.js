const addToCart = async (req, res) => {
    try {
        return res.status(410).json({
            success: false,
            message: "Cart API removed (MongoDB removed). Cart is handled locally on the frontend."
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }

}

const removeFromCart = async (req, res) => {
    try {
        return res.status(410).json({
            success: false,
            message: "Cart API removed (MongoDB removed). Cart is handled locally on the frontend."
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const incrementQuantity = async (req, res) => {
    try {
        return res.status(410).json({
            success: false,
            message: "Cart API removed (MongoDB removed). Cart is handled locally on the frontend."
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const decrementQuantity = async (req, res) => {
    try {
        return res.status(410).json({
            success: false,
            message: "Cart API removed (MongoDB removed). Cart is handled locally on the frontend."
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


  const clearCart = async(req,res) =>{
    try{
        return res.status(410).json({
            success: false,
            message: "Cart API removed (MongoDB removed). Cart is handled locally on the frontend."
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
  }

module.exports = {
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    clearCart
}