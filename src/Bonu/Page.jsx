import React from 'react';

export default function PolvonBurgerPoster() {
  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 font-sans select-none">
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600&family=Montserrat:ital,wght@0,600;0,700;0,900;1,800;1,900&family=Yellowtail&display=swap');
        .font-script { font-family: 'Yellowtail', cursive; }
        .font-anton { font-family: 'Anton', sans-serif; }
        .font-hand { font-family: 'Caveat', cursive; }
        .font-mont { font-family: 'Montserrat', sans-serif; }
      `}</style>

      {/* Asosiy 16:9 Poster */}
      <div className="relative w-full max-w-5xl aspect-video bg-neutral-950 overflow-hidden shadow-2xl border border-neutral-800 flex items-center justify-between px-12">
        
        {/* Orqa fon radial yorug'ligi */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black opacity-90" />

        {/* Orqa fondagi xira POLVON BURGER yozuvi */}
        <div className="absolute top-6 right-12 pointer-events-none opacity-5 -rotate-6 text-right">
          <div className="font-mont font-black italic text-8xl text-white tracking-tighter leading-none">
            POLVON
          </div>
          <div className="font-mont font-black italic text-7xl text-white tracking-tight leading-none">
            BURGER
          </div>
        </div>

        {/* Yuqori chap burchakdagi sariq chiziqlar */}
        <div className="absolute -top-12 -left-16 w-64 h-16 bg-amber-400 -rotate-35 rounded-full opacity-95" />
        <div className="absolute -top-6 -left-20 w-56 h-4 bg-amber-500 -rotate-35 rounded-full opacity-80" />

        {/* Pastki o'ng burchakdagi sariq chiziqlar */}
        <div className="absolute -bottom-12 -right-16 w-80 h-20 bg-amber-400 -rotate-35 rounded-full opacity-95" />
        <div className="absolute -bottom-4 -right-24 w-72 h-5 bg-amber-500 -rotate-35 rounded-full opacity-80" />

        {/* CHAP TOMON: Xot-dog rasmi va Logotip */}
        <div className="relative z-10 w-1/2 h-full flex flex-col justify-between py-8">
          {/* Bug' effekti */}
          <div className="absolute top-12 left-24 w-40 h-24 bg-white/10 blur-2xl rounded-full pointer-events-none" />

          {/* Xot-dog rasmi */}
          <div className="my-auto relative flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=900&q=85"
              alt="Klassik Xot-dog"
              className="w-full max-w-md object-contain drop-shadow-2xl rounded-2xl transform -rotate-3"
            />
          </div>

          {/* Pastki chap burchakdagi POLVON BURGER logotipi */}
          <div className="flex flex-col items-start w-44 -rotate-3">
            <span className="font-mont font-black italic text-3xl text-amber-400 leading-none tracking-tight drop-shadow">
              POLVON
            </span>
            <div className="flex items-center gap-2 -mt-1">
              <span className="font-mont font-black italic text-xl text-white tracking-wider">
                BURGER
              </span>
              {/* Kichik burger ikonkasi */}
              <div className="w-6 h-5 flex flex-col justify-between py-0.5">
                <div className="w-full h-1.5 bg-amber-400 rounded-t-full" />
                <div className="w-full h-0.5 bg-amber-500 rounded-full" />
                <div className="w-full h-1 bg-amber-400 rounded-b-md" />
              </div>
            </div>
            <div className="w-32 h-0.5 bg-white/80 mt-1 rounded-full" />
          </div>
        </div>

        {/* O'NG TOMON: Sarlavha, Menyu va Narxlar */}
        <div className="relative z-10 w-1/2 flex flex-col items-center justify-center pl-4">
          
          {/* Klassik XOT-DOG sarlavhasi */}
          <div className="text-center relative mb-3">
            <h2 className="font-script text-7xl text-amber-400 -rotate-6 drop-shadow-lg leading-none">
              Klassik
            </h2>
            <h1 className="font-anton text-8xl text-white tracking-wider uppercase -rotate-3 -mt-3 drop-shadow-xl leading-none">
              XOT-DOG
            </h1>
            {/* Tagidagi sariq chiziq */}
            <div className="w-80 h-2.5 bg-amber-400 rounded-full mx-auto mt-1 -rotate-2" />
          </div>

          {/* Shior chiziqlar bilan */}
          <div className="flex items-center gap-3 w-full max-w-md my-4">
            <div className="h-px bg-neutral-600 flex-1" />
            <p className="font-mont font-semibold italic text-neutral-300 text-sm tracking-wide">
              Oddiy, lekin har doim mazali!
            </p>
            <div className="h-px bg-neutral-600 flex-1" />
          </div>

          {/* Narxlar va O'lchamlar jadvali */}
          <div className="flex items-center justify-between w-full max-w-md mt-2 gap-5">
            
            {/* Chap ustun: Mini va Karalevskiy */}
            <div className="flex flex-col gap-3.5 flex-1">
              {/* Mini */}
              <div className="flex items-center gap-3 border border-amber-400/70 rounded-full px-5 py-2.5 bg-neutral-900/60">
                <div className="w-6 h-5 flex flex-col justify-between py-0.5 shrink-0">
                  <div className="w-full h-1.5 border border-amber-400 rounded-t-full" />
                  <div className="w-full h-0.5 bg-amber-400 rounded-full" />
                  <div className="w-full h-1 border border-amber-400 rounded-b-md" />
                </div>
                <span className="font-mont font-bold italic text-white text-lg">
                  Mini
                </span>
              </div>

              {/* Karalevskiy */}
              <div className="flex items-center gap-3 border border-amber-400/70 rounded-full px-5 py-2.5 bg-neutral-900/60">
                <div className="w-6 h-5 flex flex-col justify-between py-0.5 shrink-0">
                  <div className="w-full h-1.5 border border-amber-400 rounded-t-full" />
                  <div className="w-full h-0.5 bg-amber-400 rounded-full" />
                  <div className="w-full h-1 border border-amber-400 rounded-b-md" />
                </div>
                <span className="font-mont font-bold italic text-white text-lg">
                  Karalevskiy
                </span>
              </div>
            </div>

            {/* O'rtadagi sariq ajratuvchi chiziq */}
            <div className="w-0.5 h-28 bg-amber-400/80 rounded-full" />

            {/* O'ng ustun: Narxlar */}
            <div className="flex flex-col gap-4 text-right">
              <div className="font-anton italic text-4xl text-amber-400 tracking-wide">
                10 000 <span className="font-mont text-xl font-bold">so‘m</span>
              </div>
              <div className="font-anton italic text-4xl text-amber-400 tracking-wide">
                15 000 <span className="font-mont text-xl font-bold">so‘m</span>
              </div>
            </div>

          </div>
        </div>

        {/* Pastki o'ng qo'lyozma shior */}
        <p className="absolute bottom-5 right-24 font-hand text-2xl text-neutral-400 -rotate-6 z-10">
          Mazali ta'm - yaxshi kayfiyat!
        </p>

      </div>
    </div>
  );
}