import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  return (
    <section className="py-32 px-6 max-w-5xl mx-auto relative min-h-[600px] flex flex-col items-center justify-center">
      
      {/* Scattered Avatars around the perimeter */}
      <img src="/0be3546621a0c82f467a1065092444bbcf328c11.png" alt="Avatar" className="absolute left-10 top-20 w-24 h-24 rounded-full object-cover" />
      <img src="/e1510bf92e503b24bd6f16dfd4f7bd4643d7dff7.png" alt="Avatar" className="absolute left-0 top-1/2 w-12 h-12 rounded-full object-cover" />
      <img src="/a3b22f9c9d55d92d7b1b04f8c72abda291bb5ff2.png" alt="Avatar" className="absolute left-20 bottom-32 w-32 h-32 rounded-full object-cover" />
      <img src="/9fafd71fcaf807d27868bc021bfd2b706ca4a104.png" alt="Avatar" className="absolute left-5 bottom-0 w-20 h-20 rounded-full object-cover" />
      
      <img src="/42ecea29e6da48d7cf7986754edad6a520cf49bc.png" alt="Avatar" className="absolute right-10 top-24 w-24 h-24 rounded-full object-cover" />
      <img src="/0c27648bdc88f3209ccfbcc5d9b9d169cf99426c.png" alt="Avatar" className="absolute right-32 top-1/2 w-12 h-12 rounded-full object-cover" />
      <img src="/b73f7d3f3f97b55b8691134f55142949dcc75229.png" alt="Avatar" className="absolute right-20 bottom-48 w-16 h-16 rounded-full object-cover" />
      <img src="/0be3546621a0c82f467a1065092444bbcf328c11.png" alt="Avatar" className="absolute right-0 bottom-0 w-40 h-40 rounded-full object-cover" />

      <h2 className="text-4xl md:text-5xl font-normal mb-8 text-center relative z-10">
        <span className="bg-brandGreen px-4 py-1 rounded-full inline-block">What</span> our customer <br/> 
        says <span className="relative">About Us<span className="absolute left-0 -bottom-1 w-full h-1 bg-brandYellow -z-10"></span></span>
      </h2>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-brandGreen/40 rounded-[3rem] p-12 max-w-2xl text-center relative z-10"
      >
        <div className="text-6xl text-gray-300 absolute top-8 left-8 font-serif leading-none">"</div>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed px-8 relative z-10">
          Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% 
          increase in traffic with in days since its launch. They also had an impressive ability to use technologies 
          that the company hasn't used, which have also proved to be easy to use and reliable
        </p>
        <div className="text-6xl text-gray-300 absolute bottom-4 right-8 font-serif rotate-180 leading-none">"</div>
      </motion.div>
    </section>
  );
};

export default Testimonials;