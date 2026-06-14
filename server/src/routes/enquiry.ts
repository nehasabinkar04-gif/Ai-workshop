import express, { Router, Request, Response } from 'express'
import Enquiry from '../models/Enquiry'
import { validateEnquiry } from '../middleware/validation'

const router: Router = express.Router()

router.post('/enquiry', validateEnquiry, async (req: Request, res: Response) => {
  try {
    const { name, email, phone } = req.body

    const enquiry = new Enquiry({
      name,
      email,
      phone
    })

    await enquiry.save()

    return res.status(201).json({
      success: true,
      message: 'Thank you for your enquiry! We will contact you soon.',
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        createdAt: enquiry.createdAt
      }
    })
  } catch (error: any) {
    console.error('Error saving enquiry:', error)
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing your enquiry. Please try again.'
    })
  }
})

router.get('/enquiry/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'API is working correctly'
  })
})

export default router
