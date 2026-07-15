import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-8 px-6 max-w-7xl mx-auto">
      <div className="text-3xl font-normal tracking-tight">Elementum</div>
      <div className="hidden md:flex space-x-12 text-sm font-medium text-gray-700">
        <a href="#" className="hover:text-black transition-colors">Home</a>
        <a href="#" className="hover:text-black transition-colors">Studio</a>
        <a href="#" className="hover:text-black transition-colors">Services</a>
        <a href="#" className="hover:text-black transition-colors">Contact</a>
        <a href="#" className="hover:text-black transition-colors">FAQs</a>
      </div>
      <div>
        <button className="flex flex-col space-y-1.5 p-2 hover:opacity-70 transition-opacity">
          <span className="w-8 h-px bg-black block"></span>
          <span className="w-8 h-px bg-black block"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;