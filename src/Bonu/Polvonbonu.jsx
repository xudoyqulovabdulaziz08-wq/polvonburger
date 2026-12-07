
import React from "react";

const Polvonbonu = () => {
  const products = [
    { name: "Mini", price: "10 000" },
    { name: "Karalevskiy", price: "15 000" },
  ];

  return (
    <main className="min-h-screen w-full bg-[#000000] text-white font-sans overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600&family=Montserrat:ital,wght@0,600;0,700;0,900;1,800;1,900&family=Yellowtail&display=swap');

        .font-script {
          font-family: 'Yellowtail', cursive;
        }

        .font-anton {
          font-family: 'Anton', sans-serif;
        }

        .font-hand {
          font-family: 'Caveat', cursive;
        }

        .font-mont {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>

      {/* Full screen container */}
      <section className="relative min-h-screen w-full flex items-center justify-center px-4 py-8 sm:px-6 lg:px-10 xl:px-16">
        {/* Background */}
        <div className="absolute inset-0 bg-[#000000]" />

        {/* Background watermark */}
        <div className="absolute top-5 right-5 sm:right-12 pointer-events-none select-none opacity-[0.035] -rotate-6 text-right">
          <div className="font-mont font-black italic text-6xl sm:text-8xl lg:text-[130px] leading-none">
            POLVON
          </div>
          <div className="font-mont font-black italic text-5xl sm:text-7xl lg:text-[100px] leading-none">
            BURGER
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 xl:gap-16">
          {/* LEFT SIDE */}
          <div className="w-full flex flex-col justify-between items-center lg:items-start gap-8">
            {/* Hot dog image */}
            <div className="relative w-full max-w-[750px] mx-auto lg:mx-0">
              <div className="absolute inset-5 bg-amber-400/10 blur-3xl rounded-full" />

              <img
                src="https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=1200&q=90"
                alt="Klassik Xot-dog"
                className="
                  relative w-full
                  aspect-[16/10]
                  object-cover
                  rounded-2xl sm:rounded-3xl
                  shadow-2xl
                  -rotate-1
                  transition-transform duration-500
                  hover:rotate-0 hover:scale-[1.02]
                "
              />
            </div>

            {/* Logo */}
            <div className="flex flex-col items-start self-start ml-2 sm:ml-6 lg:ml-0">
              <span className="font-mont font-black italic text-3xl sm:text-4xl text-amber-400 leading-none">
                POLVON
              </span>

              <div className="flex items-center gap-2 -mt-1">
                <span className="font-mont font-black italic text-xl sm:text-2xl tracking-wider">
                  BURGER
                </span>

                {/* Burger icon */}
                <div className="w-7 h-6 flex flex-col justify-between py-0.5">
                  <div className="w-full h-2 bg-amber-400 rounded-t-full" />
                  <div className="w-full h-0.5 bg-amber-400 rounded-full" />
                  <div className="w-full h-1.5 bg-amber-400 rounded-b-md" />
                </div>
              </div>

              <div className="w-36 h-0.5 bg-white/80 mt-2 rounded-full" />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full flex flex-col items-center justify-center lg:pl-4 xl:pl-8">
            {/* Title */}
            <div className="text-center w-full mb-5 sm:mb-7">
              <h2
                className="
                font-script
                text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl
                text-amber-400
                -rotate-6
                leading-none
                drop-shadow-lg
              "
              >
                Klassik
              </h2>

              <h1
                className="
                font-anton
                text-6xl sm:text-7xl md:text-8xl xl:text-[110px]
                text-white
                tracking-wide
                uppercase
                -rotate-3
                -mt-2
                leading-none
                drop-shadow-xl
                whitespace-nowrap
              "
              >
                XOT-DOG
              </h1>

              <div
                className="
                w-[75%] max-w-[430px]
                h-2 sm:h-2.5
                bg-amber-400
                rounded-full
                mx-auto mt-3
                -rotate-2
              "
              />
            </div>

            {/* Subtitle */}
            <div className="flex items-center gap-3 w-full max-w-xl my-4 sm:my-6">
              <div className="h-px bg-neutral-600 flex-1" />

              <p className="font-mont font-bold italic text-neutral-300 text-xs sm:text-sm md:text-base text-center whitespace-nowrap">
                Oddiy, lekin har doim mazali!
              </p>

              <div className="h-px bg-neutral-600 flex-1" />
            </div>

            {/* Products and prices */}
            <div
              className="
              w-full max-w-xl
              flex items-center justify-center
              gap-4 sm:gap-6 md:gap-8
              mt-4 sm:mt-6
            "
            >
              {/* Product buttons */}
              <div className="flex flex-col gap-4 flex-1">
                {products.map((product) => (
                  <button
                    key={product.name}
                    type="button"
                    className="
                      group
                      w-full
                      flex items-center gap-3 sm:gap-4
                      px-4 sm:px-6
                      py-3 sm:py-4
                      rounded-full
                      border border-amber-400/80
                      bg-neutral-900/70
                      text-white
                      transition-all duration-300 ease-out
                      hover:bg-amber-400
                      hover:text-black
                      hover:border-amber-400
                      hover:shadow-[0_0_25px_rgba(251,191,36,0.3)]
                      hover:scale-[1.04]
                      active:scale-95
                    "
                  >
                    {/* Burger icon */}
                    <div className="w-7 h-6 flex flex-col justify-between py-0.5 shrink-0">
                      <div className="w-full h-2 border-2 border-amber-400 group-hover:border-black rounded-t-full transition-colors" />
                      <div className="w-full h-0.5 bg-amber-400 group-hover:bg-black rounded-full transition-colors" />
                      <div className="w-full h-1.5 border-2 border-amber-400 group-hover:border-black rounded-b-md transition-colors" />
                    </div>

                    <span className="font-mont font-bold italic text-base sm:text-lg md:text-xl">
                      {product.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="w-0.5 h-28 sm:h-32 bg-amber-400 rounded-full shrink-0" />

              {/* Prices */}
              <div className="flex flex-col gap-5 sm:gap-6 text-right shrink-0">
                {products.map((product) => (
                  <div
                    key={product.name}
                    className="
                      font-anton italic
                      text-2xl sm:text-3xl md:text-4xl xl:text-5xl
                      text-amber-400
                      tracking-wide
                      whitespace-nowrap
                    "
                  >
                    {product.price}

                    <span className="font-mont text-sm sm:text-lg md:text-xl font-bold ml-1">
                      so‘m
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
export default Polvonbonu