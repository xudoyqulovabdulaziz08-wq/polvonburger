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

      title: "Zarbdor markazi",
      description: (
        <>
          bo‘ylab <span className="text-yellow-400 font-bold">bepul</span>{" "}
          yetkazib berish

        </>
      ),
    },
  ];

  return (

    <section
      id="about"
      className="relative w-full overflow-hidden bg-black text-white py-10 sm:py-14 lg:py-16 xl:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.05),transparent_65%)]" />

      <div className="relative mx-auto w-full max-w-[1600px] 2xl:max-w-[1750px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-8 flex flex-col items-center text-center sm:mb-12">
          <div className="flex w-full items-center justify-center gap-3 sm:gap-5">
            <div className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-r from-transparent to-yellow-500/70 sm:block" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-yellow-400 sm:text-sm">
              Polvon Burger
            </span>
            <div className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-l from-transparent to-yellow-500/70 sm:block" />
          </div>

          <h2 className="mt-2 text-3xl font-black italic uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Nima uchun <span className="text-yellow-500">biz ma&apos;qul?</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col items-center justify-center rounded-2xl border border-yellow-500/20 bg-neutral-950/90 px-3 py-5 text-center transition-all duration-300 hover:border-yellow-500/60 hover:bg-neutral-900/80 sm:px-6 sm:py-8"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 transition-transform duration-300 group-hover:scale-110 sm:mb-4 sm:h-16 sm:w-16 lg:h-20 lg:w-20">
                <Icon className="text-2xl sm:text-3xl lg:text-4xl" />
              </div>

              <h3 className="text-base font-black italic leading-tight text-white sm:text-xl lg:text-2xl">
                {title}
              </h3>

              <p className="mt-1 text-xs font-medium leading-snug text-gray-300 sm:text-sm lg:text-base">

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
