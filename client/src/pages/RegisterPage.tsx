import React, { useState } from 'react'
import { Mail, User, Phone, Loader, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

interface FormData {
  name: string
  email: string
  phone: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  general?: string
}

const RegisterPage: React.FC = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      const response = await axios.post('/api/enquiry', formData)
      
      setSuccess(true)
      setSuccessMessage(response.data.message || 'Thank you for your enquiry! We will contact you soon.')
      setFormData({ name: '', email: '', phone: '' })
      
      setTimeout(() => {
        navigate('/')
      }, 3000)
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'An error occurred. Please try again.'
      setErrors({ general: errorMessage })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      {/* Back button */}
      <div className="fixed top-8 left-8 z-50">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </button>
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          {/* Form Container */}
          <div className="bg-gray-800/30 backdrop-blur-2xl border border-gray-700/50 rounded-3xl p-8 md:p-12 shadow-2xl">
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Join the
                <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Workshop
                </span>
              </h1>
              <p className="text-gray-400 text-lg">Fill in your details to complete registration</p>
            </div>

            {/* Error Alert */}
            {errors.general && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex gap-3 items-start animate-fadeIn">
                <AlertCircle className="text-red-400 mt-1 flex-shrink-0" size={20} />
                <p className="text-red-300">{errors.general}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex gap-3 items-start animate-fadeIn">
                <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-green-300 font-semibold mb-1">Registration Successful! 🎉</p>
                  <p className="text-green-300/80">{successMessage}</p>
                  <p className="text-green-300/60 text-sm mt-2">Redirecting...</p>
                </div>
              </div>
            )}

            {/* Form */}
            {!success && (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name Field */}
                <div className="animate-fadeInUp">
                  <label htmlFor="name" className="block text-base font-semibold text-white mb-4">
                    Full Name <span className="text-pink-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-5 top-5 text-purple-400" size={22} />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`w-full pl-14 pr-6 py-4 bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 transition text-lg ${
                        errors.name
                          ? 'border-red-500/50 focus:ring-red-500'
                          : 'border-gray-600/50 focus:ring-purple-500 focus:border-purple-500/50'
                      } text-white placeholder-gray-500`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-3 text-sm text-red-400 flex items-center gap-1">
                      <span>•</span> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div className="animate-fadeInUp animation-delay-100">
                  <label htmlFor="email" className="block text-base font-semibold text-white mb-4">
                    Email Address <span className="text-pink-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-5 top-5 text-purple-400" size={22} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className={`w-full pl-14 pr-6 py-4 bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 transition text-lg ${
                        errors.email
                          ? 'border-red-500/50 focus:ring-red-500'
                          : 'border-gray-600/50 focus:ring-purple-500 focus:border-purple-500/50'
                      } text-white placeholder-gray-500`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-3 text-sm text-red-400 flex items-center gap-1">
                      <span>•</span> {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone Field */}
                <div className="animate-fadeInUp animation-delay-200">
                  <label htmlFor="phone" className="block text-base font-semibold text-white mb-4">
                    Phone Number (10 digits) <span className="text-pink-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-5 top-5 text-purple-400" size={22} />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      maxLength={10}
                      className={`w-full pl-14 pr-6 py-4 bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 transition text-lg ${
                        errors.phone
                          ? 'border-red-500/50 focus:ring-red-500'
                          : 'border-gray-600/50 focus:ring-purple-500 focus:border-purple-500/50'
                      } text-white placeholder-gray-500`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-3 text-sm text-red-400 flex items-center gap-1">
                      <span>•</span> {errors.phone}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <Loader size={24} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    'Complete Registration'
                  )}
                </button>

                {/* Privacy Notice */}
                <p className="text-sm text-gray-500 text-center mt-8">
                  We respect your privacy. Your information will be used only for workshop communication.
                </p>
              </form>
            )}
          </div>

          {/* Decorative elements */}
          <div className="mt-12 text-center">
            <div className="inline-flex gap-2 text-gray-500">
              <div className="w-2 h-2 rounded-full bg-purple-500/50 animate-pulse"></div>
              <div className="w-2 h-2 rounded-full bg-pink-500/50 animate-pulse animation-delay-200"></div>
              <div className="w-2 h-2 rounded-full bg-purple-500/50 animate-pulse animation-delay-400"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
