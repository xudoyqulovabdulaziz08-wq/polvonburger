

import React from "react";
import {
  FaLocationDot,
  FaClock,
  FaPhone,
  FaPaperPlane,
  FaArrowRight,
} from "react-icons/fa6";

const Manzil = () => {
  const location = {
    lat: 40.090491,
    lng: 68.166017,
  };

  const mapUrl = `https://maps.google.com/maps?q=${location.lat},${location.lng}&z=17&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`;

  const phoneNumber = "+998 33 965 30 33";

  return (

    <section
      id="manzil"
      className="relative w-full overflow-hidden bg-black px-4 py-10 text-white sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-10 lg:py-20 xl:px-12"
    >
      <div className="pointer-events-none">
        <div className="absolute -left-20 -top-20 h-64 w-64  blur-[100px]" />

        <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-yellow-500/5 blur-[100px]" />

        <div className="absolute right-4 top-8 rotate-12 text-7xl font-black text-white/[0.025] sm:right-10 sm:text-9xl">
          ✦
        </div>

        <div className="absolute bottom-10 left-1/3 rotate-12 text-7xl font-black text-white/[0.025] sm:text-9xl">
          ✦
        </div>
      </div>


      <div className="relative mx-auto grid w-full max-w-7xl 2xl:max-w-[1650px] grid-cols-1 items-center gap-9 sm:gap-10 md:gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10 xl:gap-14">

        <div className="flex min-w-0 flex-col">
          <div className="mb-7 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <FaLocationDot className="shrink-0 text-4xl text-yellow-400 sm:text-5xl md:text-6xl" />

              <h1 className="min-w-0 text-4xl font-black italic uppercase leading-[0.95] sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                <span className="block text-white">
                  Bizning
                </span>

                <span className="mt-2 block text-yellow-400">
                  Manzil
                </span>
              </h1>
            </div>

            <p className="mt-4 text-base font-medium italic text-gray-300 sm:mt-5 sm:text-lg md:text-xl">
              Bizni topish juda oson!
            </p>

            <div className="mt-3 h-1 w-36 -rotate-2 rounded-full bg-yellow-400 sm:w-44" />
          </div>

          <div className="space-y-5 sm:space-y-6">
            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-yellow-400 text-lg text-yellow-400 sm:h-12 sm:w-12 sm:text-xl">
                <FaLocationDot />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <h3 className="text-base font-bold sm:text-lg">
                  Manzil:
                </h3>

                <p className="mt-1 break-words text-sm leading-relaxed text-gray-300 sm:text-base">
                  Zarbdor tumani
                  <br />
                  Aniq manzil xaritada ko‘rsatilgan
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-yellow-400 text-lg text-yellow-400 sm:h-12 sm:w-12 sm:text-xl">
                <FaClock />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <h3 className="text-base font-bold sm:text-lg">
                  Ish vaqti:
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-300 sm:text-base">
                  Har kuni: 07:00 – 22:00
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-yellow-400 text-lg text-yellow-400 sm:h-12 sm:w-12 sm:text-xl">
                <FaPhone />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <h3 className="text-base font-bold sm:text-lg">
                  Telefon:
                </h3>

                <a
                  href={`tel:${phoneNumber.replace(/\s/g, "")}`}
                  className="mt-1 inline-block break-words text-sm text-gray-300 transition-colors hover:text-yellow-400 sm:text-base"
                >
                  {phoneNumber}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <a

              href={`tel:${phoneNumber.replace(/\s/g, "")}`}
              className="group flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-yellow-400 px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-yellow-300 sm:w-auto sm:text-base"
            >
              <FaPhone className="shrink-0 text-sm" />

              <span>Buyurtma uchun qo‘ng‘iroq</span>
            </a>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border border-yellow-400 px-4 py-3 text-sm font-bold text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black sm:w-auto sm:justify-start sm:px-5 sm:text-base"

            >
              <FaPaperPlane className="shrink-0 text-base" />

              <span>Yo‘nalish olish</span>

              <FaArrowRight className="shrink-0 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="relative w-full min-w-0">
          <div className="relative overflow-hidden rounded-2xl border-2 border-yellow-400 shadow-[0_0_35px_rgba(250,204,21,0.12)] sm:rounded-3xl md:rounded-[28px]">
            <iframe
              title="Bizning manzil"
              src={mapUrl}
              width="100%"
              height="500"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[280px] w-full grayscale-[0.8] min-[400px]:h-[320px] sm:h-[380px] md:h-[420px] lg:h-[440px] xl:h-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manzil;
