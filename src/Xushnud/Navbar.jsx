import React from 'react'
import { FaHome, FaBars, FaFire, FaMapMarkerAlt, FaPhoneAlt, FaShoppingCart, FaArrowRight } from "react-icons/fa";


const Navbar = () => {
  return (

    <header className=" w-full h-24 bg-black flex items-center justify-between px-6 border-b border-gray-800">
      <div className="flex items-center gap-7">
        <img
          src="/assets/polvonburger-logo.png"
          alt="Polvon Burger"
          className="h-20 w-20 object-contain"
        />
        <div className="h-12 w-px bg-gray-700" />
      </div>
      <nav className="flex items-center gap-6 text-white">
        <a href="#" className="flex items-center gap-2 px-5 py-3 rounded-full border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black active:scale-95 transition-all duration-300">
          <FaHome className="text-lg" />
          <span>Bosh sahifa</span>
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-yellow-500 active:scale-95 transition-all duration-300">
          <FaBars className="text-xl" />
          Menyu
        </a>
        <div className="h-7 w-px bg-gray-700" />
        <a href="#" className="flex items-center gap-3 hover:text-yellow-500 active:scale-95 transition-all duration-300">
          <FaFire className="text-xl" />
          Aksiya
        </a>
        <div className="h-7 w-px bg-gray-700" />
        <a href="#" className="flex items-center gap-3 hover:text-yellow-500 active:scale-95 transition-all duration-300">
          <FaMapMarkerAlt className="text-xl" />
          Biz haqimizda
        </a>
        <div className="h-7 w-px bg-gray-700" />
        <a href="#" className="flex items-center gap-3 hover:text-yellow-500 active:scale-95 transition-all duration-300">
          <FaPhoneAlt className="text-xl" />
          Aloqa
        </a>
      </nav>
      <div className="h-12 w-px bg-gray-700" />
      <button className="bg-yellow-500 text-black font-bold rounded-full px-7 py-4 flex items-center gap-3 hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-500/30 active:scale-95 transition-all duration-300">
        <FaShoppingCart className="text-lg" />
        Buyurtma berish
        <FaArrowRight />
      </button>

    </header>

  );
};

export default Navbar;
