const mongoose = require('mongoose')

const connectDb = async () => {
  const uri = process.env.MONGO_URI
  if (!uri) {
    console.warn('MONGO_URI is not set. Skipping MongoDB connection.')
    return
  }

  try {
    await mongoose.connect(uri)
    console.log('Database connected.')
  } catch (error) {
    console.error('Database connection failed:', error.message)
  }
}

module.exports = connectDb

