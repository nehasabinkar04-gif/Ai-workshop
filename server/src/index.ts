import dotenv from 'dotenv'
import mongoose from 'mongoose'
import app from './app'

dotenv.config()

const PORT = process.env.PORT || 5000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kidrove-workshop'

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✓ MongoDB connected successfully')
  } catch (error) {
    console.error('✗ MongoDB connection error:', error)
    process.exit(1)
  }
}

const startServer = () => {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`)
    })
  })
}

startServer()
