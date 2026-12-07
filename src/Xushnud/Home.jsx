import React from 'react'
import {
  FaArrowRight,
  FaGem,
  FaLeaf,
  FaPlay,
  FaShoppingCart,
  FaTruck,
  FaUserTie,
} from 'react-icons/fa'

const Home = () => {
  const benefits = [
    { icon: FaGem, title: 'Premium sifat', text: '100% yangi mahsulot' },
    { icon: FaUserTie, title: 'Professional oshpazlar', text: 'Tajriba va mahorat' },
    { icon: FaTruck, title: 'Tez yetkazib berish', text: "Shahar bo'ylab" },
    { icon: FaLeaf, title: 'Tabiiy mahsulotlar', text: "Sog'lom va xavfsiz" },
  ]

  return (

    <main
      id="home"
      className="relative min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)] overflow-hidden bg-[#000000] text-white flex flex-col justify-between"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_42%,rgba(245,158,11,0.12),transparent_38%)]" />

      <section className="relative mx-auto flex w-full flex-1 max-w-7xl 2xl:max-w-[1650px] flex-col items-center justify-center gap-8 px-4 pb-10 pt-8 sm:px-6 md:flex-row md:gap-4 md:px-10 lg:px-14 2xl:px-16">
        <div className="relative z-10 w-full md:w-1/2">
          <div className="mb-4 sm:mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] sm:tracking-[0.3em] text-gray-300 sm:text-sm">
            <span className="h-px w-8 sm:w-12 bg-amber-500" />
            Eng mazali burgerlar
            <span className="h-px w-8 sm:w-12 bg-amber-500" />
          </div>

          <h1 className="text-5xl min-[400px]:text-6xl font-black italic leading-[0.88] tracking-tight sm:text-7xl lg:text-8xl 2xl:text-9xl">
            POLVON
            <span className="mt-2 block text-amber-500">BURGER</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-xl sm:text-3xl 2xl:text-4xl font-semibold italic text-gray-100">
            Har bir luqmada quvonch!
          </p>
          <div className="mt-4 h-1 w-28 sm:w-32 rotate-[-5deg] rounded-full bg-amber-500" />

          <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#manzil"
              className="flex items-center gap-3 rounded-full bg-amber-500 px-5 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base 2xl:text-lg font-bold text-black transition hover:bg-amber-400 active:scale-95"
            >
              <FaShoppingCart />
              Buyurtma berish
              <FaArrowRight />
            </a>
            <a
              href="#menu"
              className="flex items-center gap-3 rounded-full border border-amber-500 px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base 2xl:text-lg font-semibold transition hover:bg-amber-500 hover:text-black"
            >
              <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-amber-500 text-amber-500">

                <FaPlay className="ml-0.5 text-xs" />
              </span>
              Menyuni ko'rish
            </a>
          </div>
        </div>

        <div className="relative w-full md:w-1/2">
          <div className="absolute inset-8 rounded-full bg-amber-500/20 blur-3xl" />
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=85"
            alt="Polvon Burger"

            className="relative mx-auto aspect-[4/3] w-full max-w-2xl 2xl:max-w-3xl rounded-2xl sm:rounded-[2rem] object-cover object-center md:[mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_100%)]"

          />
        </div>
      </section>


      <section className="relative border-t border-white/15 bg-black/70 px-4 py-5 sm:px-10">
        <div className="mx-auto grid max-w-7xl 2xl:max-w-[1650px] grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4 md:gap-0">

          {benefits.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className={`flex items-center gap-4 md:px-6 ${
                index > 0 ? 'md:border-l md:border-white/25' : ''
              }`}
            >
              <Icon className="shrink-0 text-3xl text-amber-500 sm:text-4xl" />
              <div>
                <h2 className="font-bold leading-tight">{title}</h2>
                <p className="mt-1 text-sm text-gray-400">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home

