import Joi from 'joi'
import { Request, Response, NextFunction } from 'express'

export const validateEnquiry = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    name: Joi.string()
      .trim()
      .min(2)
      .max(100)
      .required()
      .messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 2 characters',
        'any.required': 'Name is required'
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Invalid email address',
        'string.empty': 'Email is required',
        'any.required': 'Email is required'
      }),
    phone: Joi.string()
      .pattern(/^\d{10}$/)
      .required()
      .messages({
        'string.pattern.base': 'Phone must be 10 digits',
        'string.empty': 'Phone number is required',
        'any.required': 'Phone number is required'
      })
  })

  const { error, value } = schema.validate(req.body, { abortEarly: false })

  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path[0],
      message: detail.message
    }))
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    })
  }

  req.body = value
  next()
}
