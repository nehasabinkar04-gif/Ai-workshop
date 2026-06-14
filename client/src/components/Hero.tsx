import React from 'react'
import { ArrowRight, Sparkles, Zap, Users, Target } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Hero: React.FC = () => {
  const navigate = useNavigate()

  const handleEnrollClick = () => {
    navigate('/register')
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/50 rounded-full px-6 py-2 mb-8 animate-fadeInDown">
          <Sparkles size={16} className="text-purple-400" />
          <span className="text-purple-200 font-semibold text-sm">Welcome to Innovation</span>
        </div>

        {/* Main Heading */}
        <div className="mb-8 animate-fadeInUp">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            AI & Robotics
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Summer Workshop
            </span>
          </h1>
          <p className="text-2xl text-purple-200 font-light mb-4">
            Learn, Build, and Innovate with Cutting-Edge Technology
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Join our comprehensive 4-week online workshop designed for young innovators aged 8-14. 
            Master AI concepts, robotics programming, and hands-on projects with expert instructors.
          </p>
        </div>

        {/* CTA Button */}
        <div className="mb-12 animate-fadeInUp animation-delay-200">
          <button
            onClick={handleEnrollClick}
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
          >
            <span>Enroll Now</span>
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 blur opacity-0 group-hover:opacity-50 transition-opacity -z-10"></div>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 animate-fadeInUp animation-delay-400">
          {[
            { icon: Target, label: 'Age Group', value: '8-14' },
            { icon: Zap, label: 'Duration', value: '4 Weeks' },
            { icon: Users, label: 'Mode', value: 'Online' },
            { icon: ArrowRight, label: 'Fee', value: '₹2,999' }
          ].map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 hover:border-purple-400/50 transition-all duration-300 transform hover:-translate-y-2"
              >
                <IconComponent className="text-purple-400 mb-3 mx-auto group-hover:scale-110 transition-transform" size={28} />
                <p className="text-gray-300 text-sm font-medium mb-1">{stat.label}</p>
                <p className="text-white text-2xl font-bold">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <p className="text-gray-400 text-sm">Scroll to explore</p>
            <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-purple-400 rounded-full animate-scroll"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

