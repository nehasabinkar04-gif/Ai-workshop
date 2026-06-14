import React from 'react'
import { CheckCircle, Zap, Brain, Code, Users, Lightbulb, Trophy } from 'lucide-react'

const LearningOutcomes: React.FC = () => {
  const outcomes = [
    {
      icon: Brain,
      title: 'Understand AI Concepts',
      description: 'Master fundamental AI concepts including machine learning and neural networks'
    },
    {
      icon: Code,
      title: 'Robotics Programming',
      description: 'Build and program robots using popular robotics platforms and kits'
    },
    {
      icon: Zap,
      title: 'Problem-Solving Skills',
      description: 'Develop advanced problem-solving abilities through hands-on coding projects'
    },
    {
      icon: Lightbulb,
      title: 'Intelligent Systems',
      description: 'Create intelligent systems that can learn and adapt to their environment'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Collaborate with peers and present your robotic creations to the community'
    },
    {
      icon: Trophy,
      title: 'Industry Experience',
      description: 'Gain practical experience with industry-standard tools and frameworks'
    }
  ]

  return (
    <section className="py-24 bg-gray-900/50 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What You'll
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Learn & Achieve
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Master skills that matter</p>
        </div>

        {/* Learning Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => {
            const IconComponent = outcome.icon
            return (
              <div
                key={index}
                className="group relative animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Card */}
                <div className="relative bg-gray-800/30 backdrop-blur-md border border-gray-700/30 rounded-3xl p-10 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-3 h-full flex flex-col justify-center">
                  {/* Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl group-hover:from-purple-500/40 group-hover:to-pink-500/40 transition-all">
                      <IconComponent className="text-purple-400 group-hover:text-pink-400 transition-colors" size={36} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                      {outcome.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed mb-6">
                      {outcome.description}
                    </p>

                    {/* Check mark indicator */}
                    <div className="pt-6 border-t border-gray-700/30 flex justify-center items-center gap-2">
                      <CheckCircle className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                      <span className="text-sm text-gray-500 group-hover:text-green-400 transition-colors">Achievement Unlocked</span>
                    </div>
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

export default LearningOutcomes

