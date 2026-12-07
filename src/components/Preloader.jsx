import React, { useEffect, useState } from "react";

const Preloader = () => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const fadeTimer = window.setTimeout(
      () => setFading(true),
      prefersReduced ? 350 : 2500
    );
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = previousOverflow;
    }, prefersReduced ? 650 : 3000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Polvon Burger yuklanmoqda"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-4 transition-opacity duration-500 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-amber-500/15 blur-[110px] sm:h-96 sm:w-96" />

      <div className="relative flex w-full max-w-[780px] flex-col items-center">
        {/* Handwritten SVG animation */}
        <svg
          viewBox="0 0 800 260"
          className="w-full max-w-[340px] sm:max-w-[520px] md:max-w-[640px] lg:max-w-[740px] 2xl:max-w-[880px] overflow-visible"
          aria-hidden="true"
        >
          {/* "Polvon" handwritten stroke -> fill */}
          <text
            x="50%"
            y="108"
            textAnchor="middle"
            className="font-script animate-handwriting"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ fontSize: "96px", letterSpacing: "2px" }}
          >
            Polvon
          </text>

          {/* "Burger" handwritten stroke -> fill */}
          <text
            x="50%"
            y="196"
            textAnchor="middle"
            className="font-script animate-handwriting-delay"
            fill="#f59e0b"
            stroke="#f59e0b"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ fontSize: "102px", letterSpacing: "3px" }}
          >
            Burger
          </text>

          {/* Hand-drawn brush underline */}
          <path
            d="M 190 228 Q 400 208 610 226"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="5"
            strokeLinecap="round"
            className="animate-underline-draw"
          />
        </svg>

        <p
          className="mt-2 font-hand text-xl tracking-wide text-gray-300 opacity-0 sm:text-2xl md:text-3xl"
          style={{
            animation: "underline-draw 0.7s ease-out 1.7s forwards",
          }}
        >
          Har bir luqmada quvonch!
        </p>
      </div>
    </div>
  );
};

export default Preloader;
