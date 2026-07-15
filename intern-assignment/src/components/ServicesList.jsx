import React from 'react';
import { motion } from 'framer-motion';

const services = [
  { subtitle: "Office of multiple\ninterest content", title: "Colaborative & partnership" },
  { subtitle: "The hanger US Air force\ndigital experimental", title: "We talk about our weight" },
  { subtitle: "Delta faucet content,\nsocial, digital", title: "Piloting digital confidence" }
];

const ServicesList = () => {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-16">
        <h2 className="text-6xl font-normal leading-[1.1]">
          What we <span className="bg-brandGreen px-4 py-1 rounded-full inline-block">can</span><br/>
          <span className="relative">offer<span className="absolute left-0 -bottom-2 w-full h-1 bg-brandYellow -z-10"></span></span> you!
        </h2>
      </div>

      <div className="space-y-0 border-t border-gray-200">
        {services.map((service, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex flex-col md:flex-row md:items-center justify-between py-10 border-b border-gray-200 group hover:bg-gray-50 transition-colors px-2 cursor-pointer"
          >
            <p className="text-gray-600 text-sm md:w-1/4 whitespace-pre-line leading-relaxed">{service.subtitle}</p>
            <h3 className="text-4xl md:text-5xl font-normal md:w-2/3">{service.title}</h3>
            <div className="md:w-auto flex justify-end">
               {/* Long thin arrow */}
               <div className="w-16 h-px bg-gray-400 relative group-hover:bg-black transition-colors">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 border-t border-r border-gray-400 group-hover:border-black rotate-45 transition-colors"></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesList;