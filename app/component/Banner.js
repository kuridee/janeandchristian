"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Poppins, Great_Vibes } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export default function Banner() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      aria-label="Wedding Hero Banner"
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center text-center bg-stone-950 overflow-hidden"
    >
      {/* Background Image with Slow Ken Burns Ease-Out */}
      <Image
        src="/images/imo.jpg"
        alt="Christian and Jane wedding banner background"
        fill
        priority
        sizes="100vw"
        className={`object-cover object-center transition-transform duration-[2500ms] ease-out ${
          isLoaded ? "scale-100" : "scale-110"
        }`}
      />

      {/* Multi-Layered Vignette & Warm Editorial Tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-rose-950/25 to-stone-950/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(12,10,9,0.55)_100%)]"
      />

      {/* Subtle Inset Editorial Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 rounded-3xl border border-white/20"
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center px-6 max-w-5xl mx-auto">
        {/* Top Eyebrow with Hairline Rules */}
        <div
          className={`flex items-center justify-center gap-3 sm:gap-4 mb-5 transition-all duration-1000 ease-out transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="w-10 sm:w-16 h-[1px] bg-rose-200/60" />
          <span
            className={`${poppins.className} text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-100 font-light`}
          >
            The Wedding of
          </span>
          <span className="w-10 sm:w-16 h-[1px] bg-rose-200/60" />
        </div>

        {/* Couple Names in Calligraphic Script */}
        <h1 className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-5 text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          <span
            className={`${greatVibes.className} text-6xl sm:text-8xl md:text-9xl leading-none transition-all duration-1000 delay-200 ease-out transform ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Christian
          </span>

          <span
            className={`${greatVibes.className} text-4xl sm:text-6xl md:text-7xl text-rose-200/90 my-1 sm:my-0 transition-all duration-1000 delay-400 ease-out transform ${
              isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            &amp;
          </span>

          <span
            className={`${greatVibes.className} text-6xl sm:text-8xl md:text-9xl leading-none transition-all duration-1000 delay-600 ease-out transform ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Jane
          </span>
        </h1>

        {/* Ornamental Divider & Tagline */}
        <div
          className={`mt-6 flex flex-col items-center space-y-3 transition-all duration-1000 delay-700 ease-out transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-rose-200/80 text-xl">❦</span>
          <p
            className={`${poppins.className} text-xs sm:text-sm uppercase tracking-[0.28em] text-stone-200/90 font-light`}
          >
            Forever Begins Today
          </p>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-opacity duration-1000 delay-1000 ${
          isLoaded ? "opacity-80" : "opacity-0"
        }`}
      >
        <span
          className={`${poppins.className} text-[10px] uppercase tracking-[0.3em] text-rose-100/80`}
        >
          Scroll
        </span>
        <span className="w-[1px] h-7 bg-gradient-to-b from-rose-200/80 to-transparent animate-pulse" />
      </div>
    </section>
  );
}