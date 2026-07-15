import React from 'react';
import { motion } from 'framer-motion';

const FeatureSection = ({ titleHtml, description, imageSrc, reverse, decorations }) => {
  return (
    <section className={`py-24 px-6 flex flex-col md:flex-row items-center justify-between gap-16 md:gap-24 max-w-6xl mx-auto ${reverse ? 'md:flex-row-reverse' : ''} relative`}>
      
      <motion.div 
        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 space-y-6 relative z-10"
      >
        <h2 className="text-5xl md:text-6xl font-normal leading-[1.2]" dangerouslySetInnerHTML={{ __html: titleHtml }}></h2>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-md">
          {description}
        </p>
        <div className="flex items-center gap-4 pt-4 cursor-pointer group w-max">
          <span className="text-black font-semibold text-sm group-hover:text-gray-600 transition-colors">Read more</span>
          <div className="w-24 h-px bg-gray-400 relative group-hover:bg-gray-600 transition-colors">
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 border-t border-r border-gray-400 group-hover:border-gray-600 rotate-45 transition-colors"></div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-1 relative w-full flex justify-center"
      >
        {/* Fixed circular container for perfectly round images */}
        <div className="relative w-72 h-72 md:w-96 md:h-96">
          {decorations}
          <img 
            src={imageSrc} 
            alt="Feature" 
            className="w-full h-full object-cover rounded-full aspect-square relative z-10 shadow-md"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default FeatureSection;