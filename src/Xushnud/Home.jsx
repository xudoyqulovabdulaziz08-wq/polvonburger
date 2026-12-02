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
    <main className="relative min-h-[calc(100vh-6rem)] overflow-hidden bg-[#080808] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_42%,rgba(245,158,11,0.12),transparent_38%)]" />

      <section className="relative mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-8 px-6 pb-12 pt-10 md:flex-row md:gap-0 md:px-10 lg:px-14">
        <div className="relative z-10 w-full md:w-1/2">
          <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-gray-300 sm:text-sm">
            <span className="h-px w-12 bg-amber-500" />
            Eng mazali burgerlar
            <span className="h-px w-12 bg-amber-500" />
          </div>

          <h1 className="text-6xl font-black italic leading-[0.88] tracking-tight sm:text-7xl lg:text-8xl">
            POLVON
            <span className="mt-2 block text-amber-500">BURGER</span>
          </h1>
          <p className="mt-5 text-2xl font-semibold italic text-gray-100 sm:text-3xl">
            Har bir luqmada quvonch!
          </p>
          <div className="mt-4 h-1 w-32 rotate-[-5deg] rounded-full bg-amber-500" />

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-3 rounded-full bg-amber-500 px-6 py-4 font-bold text-black transition hover:bg-amber-400 active:scale-95">
              <FaShoppingCart />
              Buyurtma berish
              <FaArrowRight />
            </button>
            <a
              href="#menu"
              className="flex items-center gap-3 rounded-full border border-amber-500 px-6 py-3.5 font-semibold transition hover:bg-amber-500 hover:text-black"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-500 text-amber-500">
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
            className="relative mx-auto aspect-[4/3] w-full max-w-2xl rounded-[2rem] object-cover object-center [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_100%)]"
          />
        </div>
      </section>

      <section className="relative border-t border-white/15 bg-black/70 px-6 py-5 sm:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 md:grid-cols-4 md:gap-0">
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
