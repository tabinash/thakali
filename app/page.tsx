import React from 'react'
import ServicesSection from './_hompage/FoodCategories'
import HeroSection from './_hompage/Hero'
import EliminateITChallengesSection from './_hompage/BestDishesSection'
import TestimonialsSection from './_hompage/RegularFoodSection'
import FAQ from './_hompage/Intro'

const page = () => {
  return (
    <div>
      <HeroSection />
      <EliminateITChallengesSection />
      <ServicesSection />
      <TestimonialsSection />
      <FAQ />
    </div>
  )
}

export default page