import React from 'react'
import Hero from '../components/Hero'
import WorkshopDetails from '../components/WorkshopDetails'
import LearningOutcomes from '../components/LearningOutcomes'
import FAQ from '../components/FAQ'

const HomePage: React.FC = () => {
  return (
    <div className="bg-gray-950 min-h-screen">
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
      <FAQ />
    </div>
  )
}

export default HomePage
