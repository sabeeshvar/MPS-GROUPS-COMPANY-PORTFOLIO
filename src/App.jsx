import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { Products } from './components/Products';
import { ProblemSolution } from './components/ProblemSolution';
import { GrowPackDetail } from './components/GrowPackDetail';
import { HowItWorks } from './components/HowItWorks';
import { OurStory } from './components/OurStory';
import { Testimonials } from './components/Testimonials';
import { PressMedia } from './components/PressMedia';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { FloatingCTA } from './components/FloatingCTA';
import { Footer } from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  // Initialize IntersectionObserver scroll reveal animations
  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#fcf9f8] text-[#434843] flex flex-col font-sans selection:bg-[#fed488] selection:text-[#061b0e]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <StatsBar />
        <Products />
        <ProblemSolution />
        <GrowPackDetail />
        <HowItWorks />
        <OurStory />
        <Testimonials />
        <PressMedia />
        <Team />
        <Contact />
      </main>
      <FloatingCTA />
      <Footer />
    </div>
  );
}
