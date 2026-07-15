import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="py-16 px-6 flex flex-col items-center text-center relative overflow-hidden">
      {/* Decorative Purple Shape */}
      <div className="absolute right-10 top-32 w-24 h-48 bg-purple-500 rounded-l-full -z-10 transform -rotate-12"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl z-10"
      >
        <h1 className="text-6xl md:text-8xl font-normal leading-[1.1] mb-8">
          The <span className="relative inline-block">
            thinkers
            <span className="absolute left-0 -bottom-2 w-[110%] h-1 bg-brandYellow -z-10 rounded-full transform -rotate-2"></span>
          </span> and <br/> 
          doers were <span className="bg-pink-200 px-6 py-2 rounded-full inline-block transform -rotate-1 shadow-sm">changing</span> <br/>
          the <span className="bg-brandGreen px-6 py-2 rounded-full inline-block shadow-sm">status</span> Quo with
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          We are a team of strategists, designers communicators, researchers. Togeather, <br/>
          we belive that progress only hghappens when you refuse to play things safe.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-24 w-full relative flex justify-center items-center h-64 max-w-5xl"
      >
        {/* Avatars positioned to form a smile/curve */}
        <img src="/e1510bf92e503b24bd6f16dfd4f7bd4643d7dff7.png" alt="Avatar" className="absolute left-0 bottom-0 w-24 h-24 rounded-full border-4 border-white object-cover" />
        <img src="/a3b22f9c9d55d92d7b1b04f8c72abda291bb5ff2.png" alt="Avatar" className="absolute left-32 bottom-12 w-28 h-28 rounded-full border-4 border-white object-cover" />
        <img src="/9fafd71fcaf807d27868bc021bfd2b706ca4a104.png" alt="Avatar" className="absolute left-1/4 top-0 w-32 h-32 rounded-full border-4 border-white object-cover" />
        <img src="/0be3546621a0c82f467a1065092444bbcf328c11.png" alt="Avatar" className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-32 h-32 rounded-full border-4 border-white object-cover" />
        <img src="/b73f7d3f3f97b55b8691134f55142949dcc75229.png" alt="Avatar" className="absolute right-1/4 top-10 w-28 h-28 rounded-full border-4 border-white object-cover" />
        <img src="/42ecea29e6da48d7cf7986754edad6a520cf49bc.png" alt="Avatar" className="absolute right-32 top-0 w-32 h-32 rounded-full border-4 border-white object-cover" />
        <img src="/0c27648bdc88f3209ccfbcc5d9b9d169cf99426c.png" alt="Avatar" className="absolute right-0 bottom-10 w-28 h-28 rounded-full border-4 border-white object-cover" />
      </motion.div>
    </section>
  );
};

export default Hero;