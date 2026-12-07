import React, { useState } from "react";
import {
  FaHome,
  FaBars,
  FaFire,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShoppingCart,
  FaArrowRight,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Bosh sahifa", icon: FaHome, href: "#home" },
    { label: "Menyu", icon: FaBars, href: "#menu" },
    { label: "Aksiya", icon: FaFire, href: "#offers" },
    { label: "Biz haqimizda", icon: FaMapMarkerAlt, href: "#about" },
    { label: "Aloqa", icon: FaPhoneAlt, href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b border-gray-800">
      <div className="mx-auto flex h-20 sm:h-22 lg:h-24 max-w-[1920px] items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 sm:gap-5"
          aria-label="Polvon Burger bosh sahifa"
        >
          <img
            src="/assets/polvonburger-logo.png"
            alt="Polvon Burger"
            className="h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 object-contain"
          />
          <div className="hidden sm:block h-10 lg:h-12 w-px bg-gray-700" />
        </a>

        <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-7 text-white">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isHome = index === 0;

            return (
              <React.Fragment key={item.label}>
                <a
                  href={item.href}
                  className={`group flex items-center gap-2 whitespace-nowrap rounded-full px-3 xl:px-4 py-3 font-medium transition-all duration-300 active:scale-95 ${
                    isHome
                      ? "border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black"
                      : "hover:text-yellow-500"
                  }`}
                >
                  <Icon className="text-base xl:text-lg transition-transform duration-300 group-hover:scale-110" />
                  <span className="text-sm xl:text-base">{item.label}</span>
                </a>
                {index === 1 && <div className="h-7 w-px bg-gray-700" />}
                {index > 1 && index < 4 && (
                  <div className="h-7 w-px bg-gray-700" />
                )}
              </React.Fragment>
            );
          })}
        </nav>

        <div className="hidden lg:block h-12 w-px bg-gray-700 mx-3 xl:mx-5" />

        <a

          href="#manzil"

          className="hidden lg:flex shrink-0 items-center gap-2 xl:gap-3 rounded-full bg-yellow-500 px-4 xl:px-7 py-3 xl:py-4 font-bold text-black transition-all duration-300 hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-500/30 active:scale-95"
        >
          <FaShoppingCart className="text-base xl:text-lg" />
          <span className="text-sm xl:text-base whitespace-nowrap">
            Buyurtma berish
          </span>
          <FaArrowRight className="text-sm" />
        </a>

        <div className="flex lg:hidden items-center gap-2 sm:gap-3">
          <a

            href="#manzil"

            aria-label="Buyurtma berish"
            className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-yellow-500 text-black transition-all duration-300 hover:bg-yellow-400 active:scale-95"
          >
            <FaShoppingCart className="text-lg" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gray-700 text-white transition-all duration-300 hover:border-yellow-500 hover:text-yellow-500 active:scale-95"
          >
            {menuOpen ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden border-t border-gray-800 transition-all duration-300 ${
          menuOpen
            ? "max-h-[450px] opacity-100"
            : "max-h-0 opacity-0 border-t-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1920px] flex-col gap-1 px-4 py-3 sm:px-6">
          {navItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className={`flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-200 active:scale-[0.98] ${
                  index === 0
                    ? "bg-yellow-500/10 text-yellow-500"
                    : "text-gray-300 hover:bg-gray-900 hover:text-yellow-500"
                }`}
              >
                <Icon className="text-lg" />
                <span className="font-medium">{item.label}</span>
                <FaArrowRight className="ml-auto text-xs opacity-50" />
              </a>
            );
          })}

          <a

            href="#manzil"

            onClick={closeMenu}
            className="mt-2 flex items-center justify-center gap-3 rounded-xl bg-yellow-500 px-5 py-4 font-bold text-black transition-all duration-300 hover:bg-yellow-400 active:scale-[0.98]"
          >
            <FaShoppingCart />
            Buyurtma berish
            <FaArrowRight />
          </a>
        </nav>
      </div>
    </header>
  );
};


export default Navbar;

