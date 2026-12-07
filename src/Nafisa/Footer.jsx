import React from "react";
import {
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,

  FaInstagram,
} from "react-icons/fa";

const INSTAGRAM_URL =
  "https://www.instagram.com/polvon_burger_zarbdor?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[#070707] text-white border-t border-yellow-500/30"
    >
      <div className="mx-auto max-w-[1600px] 2xl:max-w-[1750px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-2 xl:grid-cols-[1fr_1.2fr_0.9fr_1.15fr] gap-x-3 gap-y-3 sm:gap-x-7 sm:gap-y-5 xl:gap-x-0 py-4 sm:py-8 lg:py-10">
          {/* Logo */}

          <div className="col-span-1 flex items-center justify-center xl:justify-start xl:pr-10">
            <img
              src="/assets/polvonburger-logo.png"
              alt="Polvon Burger"

              className="w-full max-w-[76px] sm:max-w-[160px] md:max-w-[200px] xl:max-w-[260px] h-auto object-contain"
            />
          </div>

          {/* Address & Phone */}
          <div className="col-span-1 flex flex-col justify-center gap-2 sm:gap-5 xl:border-l xl:border-yellow-500/25 xl:px-7 2xl:px-10">
            <div className="flex items-start gap-1.5 sm:gap-4">
              <FaMapMarkerAlt className="text-yellow-500 text-sm sm:text-3xl shrink-0 mt-0.5 sm:mt-1" />

              <div>
                <h3 className="text-xs sm:text-xl lg:text-2xl font-extrabold italic">
                  Bizning manzil:
                </h3>

                <p className="mt-0.5 sm:mt-2 text-gray-300 text-[11px] sm:text-base lg:text-lg leading-snug sm:leading-relaxed">
                  Zarbdor tumani
                  <span className="hidden sm:inline">
                    <br />
                    bo‘ylab bepul yetkazib berish.
                  </span>

                </p>
              </div>
            </div>

            <a

              href="tel:+998339653033"
              className="flex items-center gap-1.5 sm:gap-4 group w-fit"
            >
              <FaPhoneAlt className="text-yellow-500 text-sm sm:text-3xl shrink-0" />

              <span className="text-xs sm:text-lg lg:text-xl font-extrabold whitespace-nowrap group-hover:text-yellow-500 transition-colors">
                +998 33 965 30 33

              </span>
            </a>
          </div>


          {/* Working hours */}
          <div className="col-span-1 flex items-center sm:items-start justify-center gap-1.5 sm:gap-4 border-t border-yellow-500/20 xl:border-t-0 xl:border-l xl:border-yellow-500/25 pt-3 sm:pt-6 xl:pt-0 xl:px-6 2xl:px-8">
            <FaClock className="text-yellow-500 text-sm sm:text-3xl shrink-0 sm:mt-1" />

            <div className="text-left xl:text-center">
              <h3 className="text-xs sm:text-xl lg:text-2xl font-extrabold italic">
                Ish vaqti:
              </h3>

              <p className="hidden sm:block mt-2 sm:mt-4 text-gray-300 text-xs sm:text-base lg:text-lg">
                Har kuni:
              </p>

              <p className="mt-0.5 sm:mt-1 text-xs sm:text-2xl lg:text-3xl font-black whitespace-nowrap">
                07:00 – 22:00

              </p>
            </div>
          </div>


          {/* Instagram */}
          <div className="col-span-1 flex flex-col justify-center border-t border-yellow-500/20 xl:border-t-0 xl:border-l xl:border-yellow-500/25 pt-3 sm:pt-6 xl:pt-0 xl:px-6 2xl:px-8">
            <h3 className="hidden sm:block text-sm sm:text-xl lg:text-2xl font-extrabold text-center sm:text-left">
              Biz Instagramda:
            </h3>

            <div className="flex items-center justify-center sm:justify-start sm:mt-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Polvon Burger Instagram"
                className="group inline-flex items-center gap-2 sm:gap-3 rounded-full border border-white/20 bg-white/5 px-2.5 py-1.5 sm:px-4 sm:py-2.5 transition-all duration-300 hover:border-yellow-500 hover:bg-yellow-500 hover:text-black"
              >
                <span className="w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-white text-black flex items-center justify-center text-xs sm:text-lg shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <FaInstagram />
                </span>
                <span className="text-[11px] sm:text-sm lg:text-base font-bold truncate">
                  @polvon_burger_zarbdor
                </span>
              </a>
            </div>

            <p className="hidden xl:block mt-5 font-script text-2xl lg:text-3xl text-yellow-500 leading-tight">

              Polvon Burger –
              <br />
              har doim siz bilan!
            </p>


            <div className="hidden xl:block w-24 h-1 bg-yellow-500 rounded-full mt-3 -rotate-6" />
          </div>

          <div className="hidden sm:flex col-span-2 xl:hidden justify-center pt-1">

            <p className="font-script text-xl sm:text-2xl text-yellow-500">
              Polvon Burger – har doim siz bilan!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-5 pb-3 sm:pb-6">
          <div className="h-[1.5px] sm:h-[2px] flex-1 bg-yellow-500 rounded-full" />

          <p className="text-gray-400 text-[10px] sm:text-sm lg:text-base text-center whitespace-nowrap">
            © 2026 Polvon Burger. Barcha huquqlar himoyalangan.
          </p>

          <div className="h-[1.5px] sm:h-[2px] flex-1 bg-yellow-500 rounded-full" />

        </div>
      </div>
    </footer>
  );
};

export default Footer;
