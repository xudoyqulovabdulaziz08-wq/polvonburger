import React from "react";
import {
  FaStopwatch,
  FaWallet,
  FaShieldAlt,
  FaMotorcycle,
} from "react-icons/fa";

const WhyUs = () => {
  const benefits = [
    {
      icon: FaStopwatch,
      title: "Tezkor",
      description: "tayyorlash",
    },
    {
      icon: FaWallet,
      title: "Arzon",
      description: "narx",
    },
    {
      icon: FaShieldAlt,
      title: "Sifatli",
      description: "mahsulot",
    },
    {
      icon: FaMotorcycle,
      title: "Zarbod center",
      description: (
        <>
          bo‘ylab <span className="text-yellow-500 font-bold">bepul</span>
          <br className="hidden xl:block" /> yetkazib berish.
        </>
      ),
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-black text-white py-9 sm:py-11 lg:py-14 xl:py-16">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,190,0,0.035),transparent_65%)]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-7 md:px-10 lg:px-12 xl:px-16">
        <div className="flex flex-col items-center mb-8 sm:mb-10 lg:mb-12">
          <div className="flex items-center justify-center gap-3 sm:gap-6 w-full">
            <div className="hidden sm:block flex-1 max-w-[200px] h-[2px] bg-yellow-500 rounded-full" />

            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black italic tracking-tight text-center uppercase">
              NIMA UCHUN
            </h2>

            <div className="hidden sm:block flex-1 max-w-[200px] h-[2px] bg-yellow-500 rounded-full" />
          </div>

          <h3 className="mt-1 sm:mt-2 text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black italic tracking-tight text-center uppercase text-yellow-500 leading-none">
            BIZ MA'QUL?
          </h3>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className={`
                flex flex-col items-center justify-start text-center
                px-2 py-5 sm:px-5 sm:py-6 md:px-7 lg:px-8
                xl:py-2
                ${index % 2 === 0 ? "border-r border-yellow-500/70" : ""}
                ${index < 2 ? "border-b border-yellow-500/70" : ""}
                xl:border-b-0
                ${index !== 3 ? "xl:border-r xl:border-yellow-500/70" : "xl:border-r-0"}
              `}
            >
              <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 mb-3 sm:mb-4">
                <div className="absolute inset-0 rounded-full bg-yellow-500/10 blur-2xl" />

                <Icon className="relative z-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white transition-transform duration-300 hover:scale-110" />
              </div>

              <h4 className="text-lg sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-black italic leading-tight">
                {title}
              </h4>

              <p className="mt-1 text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-2xl font-medium leading-snug text-gray-200">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
