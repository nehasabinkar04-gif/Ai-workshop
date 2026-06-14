import React from 'react'
import { Calendar, Clock, Globe, DollarSign, Users } from 'lucide-react'

const WorkshopDetails: React.FC = () => {
  const details = [
    {
      icon: Users,
      label: 'Age Group',
      value: '8 - 14 Years'
    },
    {
      icon: Clock,
      label: 'Duration',
      value: '4 Weeks'
    },
    {
      icon: Globe,
      label: 'Mode',
      value: 'Online'
    },
    {
      icon: DollarSign,
      label: 'Fee',
      value: '₹2,999'
    },
    {
      icon: Calendar,
      label: 'Start Date',
      value: '15 July 2026'
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-950 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Workshop
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Details
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Everything you need to know</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {details.map((detail, index) => {
            const IconComponent = detail.icon
            return (
              <div
                key={index}
                className="group relative animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Card */}
                <div className="relative bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-12 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-3 h-full flex flex-col justify-center">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-6 p-5 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl group-hover:from-purple-500/40 group-hover:to-pink-500/40 transition-all duration-300">
                      <IconComponent className="text-purple-400 group-hover:text-pink-400 transition-colors" size={40} />
                    </div>
                    <p className="text-gray-400 text-base font-medium mb-4 tracking-wide">{detail.label}</p>
                    <p className="text-white text-3xl font-bold group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                      {detail.value}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WorkshopDetails

