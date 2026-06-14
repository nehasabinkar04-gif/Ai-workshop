import React, { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const FAQ: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  const faqs: FAQItem[] = [
    {
      question: 'What prior experience do I need?',
      answer: 'No prior experience is required! Our workshop is designed for beginners aged 8-14. We start with the basics and gradually progress to more complex concepts. Basic computer usage skills are helpful but not essential.'
    },
    {
      question: 'What equipment do I need for the workshop?',
      answer: 'You will need a computer (Windows, Mac, or Linux) with internet connectivity. We recommend a laptop for better experience. Optional robotics kits can be purchased separately, but the initial sessions focus on AI concepts and simulations.'
    },
    {
      question: 'Are there any prerequisites or age restrictions?',
      answer: 'The workshop is designed for children aged 8-14 years. There are no strict prerequisites. We welcome learners of all skill levels, from complete beginners to those with some coding experience.'
    },
    {
      question: 'Will I get a certificate upon completion?',
      answer: 'Yes! All participants who complete the workshop will receive a participation certificate. Those who complete all projects and assignments will receive an additional achievement certificate.'
    },
    {
      question: 'Is this a live or recorded course?',
      answer: 'This is a live online workshop with scheduled sessions. All sessions are also recorded and available for later viewing if you miss a class.'
    },
    {
      question: 'What is your refund policy?',
      answer: 'We offer a 7-day money-back guarantee if you are not satisfied with the course. For cancellations within 7 days of the start date, a 50% refund is provided. No refunds are available after 2 weeks of the course start date.'
    }
  ]

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950 to-gray-900 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Get answers to common questions</p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group animate-fadeInUp"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => toggleExpand(index)}
                className="w-full px-8 py-6 bg-gray-800/50 hover:bg-gray-800/80 backdrop-blur-md border border-gray-700/50 hover:border-purple-500/50 rounded-2xl transition-all duration-300 flex justify-between items-center group hover:-translate-y-2"
              >
                <div className="flex items-center gap-4 text-left">
                  <HelpCircle className="text-purple-400 flex-shrink-0 min-w-6" size={24} />
                  <h3 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                    {faq.question}
                  </h3>
                </div>
                <div className="flex-shrink-0 ml-4">
                  {expandedIndex === index ? (
                    <ChevronUp className="text-purple-400 transition-transform" size={28} />
                  ) : (
                    <ChevronDown className="text-gray-500 group-hover:text-purple-400 transition-colors" size={28} />
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {expandedIndex === index && (
                <div className="mt-2 px-8 py-6 bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl border-t-0 backdrop-blur-sm animate-fadeIn text-center">
                  <p className="text-gray-300 leading-relaxed text-lg">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ

