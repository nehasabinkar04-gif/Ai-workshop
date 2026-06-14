import express, { Express } from 'express'
import cors from 'cors'
import enquiryRouter from './routes/enquiry'

const app: Express = express()

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}))

app.use(express.json())

app.use('/api', enquiryRouter)

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running successfully'
  })
})

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  })
})

export default app
