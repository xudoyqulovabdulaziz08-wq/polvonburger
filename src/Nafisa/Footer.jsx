import React from "react";
import {
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaTelegramPlane,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

const Footer = () => {
  const socialLinks = [
    { icon: FaTelegramPlane, href: "https://t.me/", label: "Telegram" },
    { icon: FaInstagram, href: "https://instagram.com/", label: "Instagram" },
    { icon: FaTiktok, href: "https://tiktok.com/", label: "TikTok" },
    { icon: FaYoutube, href: "https://youtube.com/", label: "YouTube" },
  ];

  return (
    <footer className="w-full bg-black text-white border-t border-yellow-500/30">
      <div className="mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-2 xl:grid-cols-[1.15fr_1.25fr_0.9fr_1.1fr] gap-x-4 sm:gap-x-7 xl:gap-x-0 py-6 sm:py-8 lg:py-10">
          <div className="col-span-1 flex items-center justify-center xl:justify-start xl:pr-10">
            <img
              src="/assets/polvonburger-logo.png"
              alt="Polvon Burger"
              className="w-full max-w-[125px] sm:max-w-[180px] md:max-w-[210px] xl:max-w-[270px] h-auto object-contain"
            />
          </div>

          <div className="col-span-1 flex flex-col justify-center gap-4 sm:gap-6 xl:border-l xl:border-yellow-500/80 xl:px-7 2xl:px-10">
            <div className="flex items-start gap-2 sm:gap-4">
              <FaMapMarkerAlt className="text-yellow-500 text-xl sm:text-3xl shrink-0 mt-1" />

              <div>
                <h3 className="text-sm sm:text-xl lg:text-2xl font-extrabold italic">
                  Bizning manzil:
                </h3>

                <p className="mt-2 text-gray-300 text-xs sm:text-base lg:text-lg leading-relaxed">
                  Zarbod center
                  <br />
                  bo‘ylab bepul yetkazib berish.
                </p>
              </div>
            </div>

            <a
              href="tel:+998901234567"
              className="flex items-center gap-2 sm:gap-4 group w-fit"
            >
              <FaPhoneAlt className="text-yellow-500 text-xl sm:text-3xl shrink-0" />

              <span className="text-xs sm:text-lg lg:text-xl font-extrabold whitespace-nowrap group-hover:text-yellow-500 transition-colors">
                +998 90 123 45 67
              </span>
            </a>
          </div>

          <div className="col-span-1 flex items-start justify-center gap-2 sm:gap-4 border-t border-yellow-500/40 xl:border-t-0 xl:border-l xl:border-yellow-500/80 pt-5 sm:pt-7 xl:pt-0 xl:px-6 2xl:px-8 mt-2 sm:mt-0">
            <FaClock className="text-yellow-500 text-xl sm:text-3xl shrink-0 mt-1" />

            <div className="text-center sm:text-left xl:text-center">
              <h3 className="text-sm sm:text-xl lg:text-2xl font-extrabold italic">
                Ish vaqti:
              </h3>

              <p className="mt-3 sm:mt-5 text-gray-300 text-xs sm:text-base lg:text-lg">
                Har kuni:
              </p>

              <p className="mt-1 text-base sm:text-2xl lg:text-3xl font-black whitespace-nowrap">
                09:00 – 23:00
              </p>
            </div>
          </div>

          <div className="col-span-1 flex flex-col justify-center border-t border-yellow-500/40 xl:border-t-0 xl:border-l xl:border-yellow-500/80 pt-5 sm:pt-7 xl:pt-0 xl:px-6 2xl:px-8 mt-2 sm:mt-0">
            <h3 className="text-sm sm:text-xl lg:text-2xl font-extrabold text-center sm:text-left">
              Biz ijtimoiy tarmoqlarda:
            </h3>

            <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 mt-3 sm:mt-5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full bg-white text-black flex items-center justify-center text-sm sm:text-xl transition-all duration-300 hover:bg-yellow-500 hover:-translate-y-1"
                >
                  <Icon />
                </a>
              ))}
            </div>

            <p className="hidden sm:block mt-5 font-script text-2xl lg:text-3xl text-yellow-500 leading-tight">
              Polvon Burger –
              <br />
              har doim siz bilan!
            </p>

            <div className="hidden sm:block w-24 h-1 bg-yellow-500 rounded-full mt-3 -rotate-6" />
          </div>

          <div className="col-span-2 xl:hidden flex justify-center">
            <p className="font-script text-xl sm:text-2xl text-yellow-500">
              Polvon Burger – har doim siz bilan!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 pb-4 sm:pb-6">
          <div className="h-[2px] flex-1 bg-yellow-500 rounded-full" />

          <p className="text-gray-400 text-[9px] sm:text-sm lg:text-base text-center whitespace-nowrap">
            © 2026 Polvon Burger. Barcha huquqlar himoyalangan.
          </p>

          <div className="h-[2px] flex-1 bg-yellow-500 rounded-full" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
