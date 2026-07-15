import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brandGreen pt-24 pb-12 px-10 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10 mb-24">
        <h2 className="text-5xl md:text-7xl font-normal mb-6">
          Subscribe to <br/> our newsletter
        </h2>
        <p className="text-gray-700 mb-10 text-sm">To make your stay special and even more memorable</p>
        <button className="bg-black text-white px-10 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors text-sm">
          Subscribe Now
        </button>
      </div>

      <div className="border-t border-gray-400/30 max-w-7xl mx-auto pt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs text-gray-700">
        <div>
          <h4 className="font-normal text-black mb-8 text-base">Company</h4>
          <ul className="space-y-6">
            <li><a href="#" className="hover:text-black">Home</a></li>
            <li><a href="#" className="hover:text-black">Studio</a></li>
            <li><a href="#" className="hover:text-black">Service</a></li>
            <li><a href="#" className="hover:text-black">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-normal text-black mb-8 text-base">Terms & Policies</h4>
          <ul className="space-y-6">
            <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-black">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-black">Explore</a></li>
            <li><a href="#" className="hover:text-black">Accessibility</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-normal text-black mb-8 text-base">Follow Us</h4>
          <ul className="space-y-6">
            <li><a href="#" className="hover:text-black">Instagram</a></li>
            <li><a href="#" className="hover:text-black">LinkedIn</a></li>
            <li><a href="#" className="hover:text-black">Youtube</a></li>
            <li><a href="#" className="hover:text-black">Twitter</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-normal text-black mb-8 text-base">Terms & Policies</h4>
          <p className="mb-6 leading-relaxed">1498w Fluton ste, STE<br/>2D Chicgo, IL 63867.</p>
          <p className="mb-6">(123) 456789000</p>
          <p>info@elementum.com</p>
        </div>
      </div>
      
      <div className="text-center text-[10px] text-gray-500 mt-20">
        ©2023 Elementum. All rights reserved
      </div>
      
      {/* Decorative Purple Shape */}
      <div className="absolute right-0 top-32 w-32 h-64 bg-purple-500 rounded-l-full -z-10"></div>
    </footer>
  );
};

export default Footer;