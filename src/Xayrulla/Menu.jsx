
import React from "react";
import { FaArrowRight } from "react-icons/fa";

const foods = [
  {
    name: "KLASSIK XOT-DOG",
    image:
      "https://images.unsplash.com/photo-1612392062126-2f8e8a8c7e4b?w=800&q=90",
    options: [
      { name: "Mini", price: "10 000" },
      { name: "Karalevskiy", price: "15 000", featured: true },
    ],
  },
  {
    name: "QAZILI XOT-DOG",
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=800&q=90",
    options: [{ name: "Standart", price: "38 000", featured: true }],
  },
  {
    name: "NON KABOB",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=90",
    options: [
      { name: "Standart", price: "20 000" },
      { name: "Bolshoy", price: "25 000", featured: true },
    ],
  },
  {
    name: "LAVASH",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=90",
    options: [{ name: "Standart", price: "30 000", featured: true }],
  },
];

const Menu = () => {
  return (
    <section
      id="menu"
      className="relative w-full overflow-hidden bg-black px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-10 xl:px-16"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-yellow-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-yellow-500/5 blur-[100px]" />

      <div className="relative mx-auto max-w-[1500px] 2xl:max-w-[1720px]">
        <div className="mb-9 text-center sm:mb-12">
          <div className="mb-2 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-yellow-500 sm:w-20" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-500">
              Polvon Burger
            </span>
            <span className="h-px w-10 bg-yellow-500 sm:w-20" />
          </div>

          <h2 className="text-3xl font-black italic tracking-tight sm:text-5xl lg:text-6xl">
            Bizning <span className="text-yellow-500">Menyu</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-400 sm:text-base lg:text-lg">
            Eng mazali burgerlar va xot-doglar siz uchun!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
          {foods.map((food) => (
            <article
              key={food.name}
              className="group flex min-h-[175px] overflow-hidden rounded-2xl border border-neutral-800 bg-[#0b0b0b] transition-all duration-300 hover:border-yellow-500/70 hover:shadow-[0_0_25px_rgba(234,179,8,0.08)] sm:min-h-[205px] lg:min-h-[225px]"
            >
              <div className="relative w-[43%] shrink-0 overflow-hidden sm:w-[45%]">
                <img
                  src={food.image}
                  alt={food.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
              </div>

              <div className="my-4 w-px shrink-0 bg-yellow-500/60 sm:my-5" />

              <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-4 sm:px-5 lg:px-6">
                <h3 className="mb-4 text-sm font-black italic leading-tight text-yellow-500 sm:text-lg lg:text-xl xl:text-2xl">
                  {food.name}
                </h3>

                <div className="flex flex-col gap-2.5 sm:gap-3">
                  {food.options.map((option) => (
                    <div
                      key={option.name}
                      className="flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="text-xs font-semibold italic text-neutral-200 sm:text-sm lg:text-base">
                        {option.name}
                      </span>

                      <span
                        className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-black italic sm:px-4 sm:py-1.5 sm:text-sm lg:text-base ${
                          option.featured
                            ? "bg-yellow-500 text-black"
                            : "border border-neutral-500 text-white"
                        }`}
                      >
                        {option.price} so'm
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#manzil"
                  className="mt-4 flex w-fit items-center gap-2 text-xs font-bold text-yellow-500 transition-colors hover:text-white sm:text-sm"
                >
                  Buyurtma berish
                  <FaArrowRight className="text-[10px]" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
