import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { About } from './components/About';
import { Products } from './components/Products';
import { ProblemSolution } from './components/ProblemSolution';
import { GrowPackDetail } from './components/GrowPackDetail';
import { TargetCustomers } from './components/TargetCustomers';
import { Technology } from './components/Technology';
import { BusinessModel } from './components/BusinessModel';
import { HowItWorks } from './components/HowItWorks';
import { OurStory } from './components/OurStory';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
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
        <About />
        <Products />
        <ProblemSolution />
        <GrowPackDetail />
        <TargetCustomers />
        <Technology />
        <BusinessModel />
        <HowItWorks />
        <OurStory />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
