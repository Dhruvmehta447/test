import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import ServicesList from './components/ServicesList';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-customTextColor max-w-7xl mx-auto overflow-hidden relative border-x-8 border-transparent md:border-white">
      
      {/* The wavy red background line from the design */}
      <div className="absolute top-[800px] left-0 w-full h-[1500px] pointer-events-none opacity-40 z-0">
        <svg viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full stroke-[#FF6B6B]" style={{ strokeWidth: '2px' }}>
          <path d="M-100 200 C 400 100, 600 400, 1100 200" />
          <path d="M1100 200 C 600 400, 300 800, -100 700" />
          <path d="M-100 700 C 300 900, 700 900, 1100 700" />
        </svg>
      </div>

      <Navbar />
      <Hero />
      
      {/* 1. Tomorrow should be better (Meeting Image) */}
      <FeatureSection 
        titleHtml="<span class='relative'>Tomorrow<span class='absolute left-0 bottom-1 w-full h-1 bg-brandYellow -z-10'></span></span> should <br/> be better than <span class='bg-brandGreen px-4 py-1 rounded-full inline-block'>today</span>"
        description="We are a team of strategists, designers communicators, researchers. Togeather, we belive that progress only happens when you refuse to play things safe."
        imageSrc="/da7717ef2f3a21b6e13dc4d9c4b346bc9b5a7682.png" 
        reverse={false}
        decorations={
          <>
            {/* Empty Outline Square (Left) */}
            <div className="absolute -left-12 md:-left-24 top-0 md:top-4 w-20 h-20 md:w-28 md:h-28 border-[3px] border-[#FF6B6B] bg-[#FF6B6B]/10 z-0"></div>
            {/* Solid Tilted Square (Top Right) */}
            <div className="absolute -top-4 -right-6 md:-top-8 md:-right-12 w-24 h-24 md:w-32 md:h-32 bg-[#FF6B6B] z-0 transform rotate-12"></div>
          </>
        }
      />

      {/* 2. See how we can help you progress (Salad Image) */}
      <FeatureSection 
        titleHtml="<span class='bg-brandGreen px-4 py-1 rounded-full inline-block'>See</span> how we can <br/> help you <span class='relative'>progress<span class='absolute left-0 bottom-1 w-full h-1 bg-brandYellow -z-10'></span></span>"
        description="We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research."
        imageSrc="/3ddf828267cb844171aaad94b1f6da3e7949acbd.png"
        reverse={true}
        decorations={
          <>
            {/* Small Tilted Triangle (Top Left - Behind image) */}
            <div className="absolute -top-4 -left-6 md:-top-8 md:-left-12 w-24 h-24 md:w-32 md:h-32 bg-[#FF6B6B] z-0 transform -rotate-[20deg]" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
            {/* Large Upright Triangle (Bottom Right - Overlapping image) */}
            <div className="absolute -bottom-8 -right-4 md:-bottom-12 md:-right-8 w-32 h-32 md:w-44 md:h-44 bg-[#FF6B6B] z-20" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
          </>
        }
      />

      <ServicesList />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;