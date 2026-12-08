"use client";

import { Poppins, Great_Vibes } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useState, useCallback, useRef, type ReactNode } from "react";
import Banner from "./component/Banner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

type PrenupPhoto = {
  id: number;
  src: string;
  alt: string;
  layout: string;
};

// 20 photos arranged in balanced 12-column editorial blocks (zero captions)
const prenupPhotos: PrenupPhoto[] = [
  // Block 1 (Rows 1-2): 6x2 hero + 6x1 wide + two 3x1 squares
  {
    id: 1,
    src: "/images/lakat.jpg",
    alt: "Prenup photo 1",
    layout: "col-span-2 md:col-span-6 md:row-span-2 h-[380px] sm:h-[460px] md:h-full",
  },
  {
    id: 2,
    src: "/images/sea.jpg",
    alt: "Prenup photo 2",
    layout: "col-span-2 md:col-span-6 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
  {
    id: 3,
    src: "/images/p1.jpg",
    alt: "Prenup photo 3",
    layout: "col-span-1 md:col-span-3 md:row-span-1 h-[220px] sm:h-[260px] md:h-full",
  },
  {
    id: 4,
    src: "/images/p2.jpg",
    alt: "Prenup photo 4",
    layout: "col-span-1 md:col-span-3 md:row-span-1 h-[220px] sm:h-[260px] md:h-full",
  },

  // Block 2 (Row 3): 4 + 8
  {
    id: 5,
    src: "/images/p3.jpg",
    alt: "Prenup photo 5",
    layout: "col-span-1 md:col-span-4 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
  {
    id: 6,
    src: "/images/p4.jpg",
    alt: "Prenup photo 6",
    layout: "col-span-1 md:col-span-8 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },

  // Block 3 (Rows 4-5): two 3x1 squares + 6x1 wide on left, 6x2 tall feature on right
  {
    id: 7,
    src: "/images/p5.jpg",
    alt: "Prenup photo 7",
    layout: "col-span-1 md:col-span-3 md:row-span-1 h-[220px] sm:h-[260px] md:h-full",
  },
  {
    id: 8,
    src: "/images/p6.jpg",
    alt: "Prenup photo 8",
    layout: "col-span-1 md:col-span-3 md:row-span-1 h-[220px] sm:h-[260px] md:h-full",
  },
  {
    id: 9,
    src: "/images/p7.jpg",
    alt: "Prenup photo 9",
    layout: "col-span-2 md:col-span-6 md:row-span-2 h-[380px] sm:h-[460px] md:h-full",
  },
  {
    id: 10,
    src: "/images/p8.jpg",
    alt: "Prenup photo 10",
    layout: "col-span-2 md:col-span-6 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },

  // Block 4 (Row 6): 4 + 4 + 4
  {
    id: 11,
    src: "/images/p9.jpg",
    alt: "Prenup photo 11",
    layout: "col-span-1 md:col-span-4 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
  {
    id: 12,
    src: "/images/p10.jpg",
    alt: "Prenup photo 12",
    layout: "col-span-1 md:col-span-4 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
  {
    id: 13,
    src: "/images/p11.jpg",
    alt: "Prenup photo 13",
    layout: "col-span-2 md:col-span-4 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },

  // Block 5 (Rows 7-8): 5x2 portrait + 7x1 wide + 4x1 & 3x1
  {
    id: 14,
    src: "/images/p12.jpg",
    alt: "Prenup photo 14",
    layout: "col-span-2 md:col-span-5 md:row-span-2 h-[380px] sm:h-[460px] md:h-full",
  },
  {
    id: 15,
    src: "/images/p18.jpg",
    alt: "Prenup photo 15",
    layout: "col-span-2 md:col-span-7 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
  {
    id: 16,
    src: "/images/p14.jpg",
    alt: "Prenup photo 16",
    layout: "col-span-1 md:col-span-4 md:row-span-1 h-[220px] sm:h-[260px] md:h-full",
  },
  {
    id: 17,
    src: "/images/p15.jpg",
    alt: "Prenup photo 17",
    layout: "col-span-1 md:col-span-3 md:row-span-1 h-[220px] sm:h-[260px] md:h-full",
  },

  // Block 6 (Row 9): 5 + 4 + 3
  {
    id: 18,
    src: "/images/p23.jpg",
    alt: "Prenup photo 18",
    layout: "col-span-1 md:col-span-5 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
  {
    id: 19,
    src: "/images/p24.jpg",
    alt: "Prenup photo 19",
    layout: "col-span-1 md:col-span-4 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
  {
    id: 20,
    src: "/images/p25.jpg",
    alt: "Prenup photo 20",
    layout: "col-span-2 md:col-span-3 md:row-span-1 h-[240px] sm:h-[280px] md:h-full",
  },
];

function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-[0.985]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

async function downloadPhotoFile(photo: PrenupPhoto) {
  try {
    const response = await fetch(photo.src);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const fileName =
      photo.src.split("/").pop()?.split("?")[0] || `prenup-${photo.id}.jpg`;

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch {
    const link = document.createElement("a");
    link.href = photo.src;
    link.download = photo.src.split("/").pop() || `prenup-${photo.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const selectedPhoto =
    selectedIndex !== null ? prenupPhotos[selectedIndex] : null;

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + prenupPhotos.length) % prenupPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % prenupPhotos.length
    );
  }, []);

  useEffect(() => {
    setIsLoaded(true);

    const fb = (
      window as unknown as { FB?: { XFBML?: { parse: () => void } } }
    ).FB;
    fb?.XFBML?.parse();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const handleDownload = async (photo: PrenupPhoto) => {
    setIsDownloading(true);
    await downloadPhotoFile(photo);
    setIsDownloading(false);
  };

  return (
    <>
      {/* Required Facebook SDK root */}
      <div id="fb-root" />

      <Script
        src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v19.0"
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />

      <Banner />

      <div
        className={`${poppins.className} min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16 text-stone-800`}
      >
        {/* Hero Section */}
        <div className="flex flex-col justify-center items-center text-center py-8">
          {/* Top Accent Badge */}
          <div
            className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ease-out transform ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-12 h-[1px] bg-rose-300/60"></span>
            <span className="text-xs uppercase tracking-[0.3em] text-rose-800 font-medium">
              We Are Getting Married
            </span>
            <span className="w-12 h-[1px] bg-rose-300/60"></span>
          </div>

          {/* Subtitle / Tagline */}
          <p
            className={`text-stone-500 font-light text-base sm:text-lg max-w-md mx-auto mb-8 tracking-wide transition-all duration-1000 delay-500 ease-out transform ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Together with their families, joyfully invite you to celebrate their love &amp; union
          </p>

          {/* Navigation Links Group */}
          <div
            className={`flex flex-wrap items-center justify-center gap-4 max-w-xl mx-auto transition-all duration-1000 delay-700 ease-out transform ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Link
              href="/invitation"
              className="px-6 py-2.5 bg-white text-stone-700 font-medium rounded-full border border-stone-200 shadow-sm hover:bg-stone-50 transition-all duration-300 min-w-[140px] text-sm text-center"
            >
              Invitation
            </Link>

            <Link
              href="/rsvp"
              className="px-6 py-2.5 bg-white text-stone-700 font-medium rounded-full border border-stone-200 shadow-sm hover:bg-stone-50 transition-all duration-300 min-w-[140px] text-sm text-center"
            >
              RSVP
            </Link>

            <Link
              href="/theday"
              className="px-6 py-2.5 bg-white text-stone-700 font-medium rounded-full border border-stone-200 shadow-sm hover:bg-stone-50 transition-all duration-300 min-w-[140px] text-sm text-center"
            >
              The Day
            </Link>
          </div>

          <div className="mt-10 text-rose-300 text-2xl">❦</div>
        </div>

        {/* Editorial Prenup Gallery (Slow Scroll Reveal, 20 Photos, Zero Captions) */}
        <section aria-label="Prenup Photos" className="space-y-8">
          <ScrollReveal className="text-center space-y-2">
            <div className="flex items-center justify-center gap-3">
              <span className="w-8 h-[1px] bg-rose-300/60" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-rose-800 font-medium">
                Gallery
              </span>
              <span className="w-8 h-[1px] bg-rose-300/60" />
            </div>
            <h2
              className={`${greatVibes.className} text-5xl sm:text-6xl text-stone-800`}
            >
              Prenup Photos
            </h2>
          </ScrollReveal>

          {/* Asymmetrical 12-Column Editorial Grid */}
          <div className="grid grid-cols-2 md:grid-cols-12 md:auto-rows-[260px] gap-3 sm:gap-5">
            {prenupPhotos.map((photo, index) => (
              <ScrollReveal
                key={photo.id}
                delayMs={(index % 3) * 120}
                className={photo.layout}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedIndex(index);
                    }
                  }}
                  aria-label={`Open ${photo.alt}`}
                  className="group relative w-full h-full overflow-hidden rounded-2xl sm:rounded-3xl bg-stone-100 shadow-sm ring-1 ring-stone-200/70 hover:shadow-xl hover:ring-rose-200 transition-all duration-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle warm vignette & inner frame on hover */}
                  <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/20 transition-colors duration-500" />
                  <div className="pointer-events-none absolute inset-3 rounded-xl sm:rounded-2xl border border-white/0 group-hover:border-white/40 transition-colors duration-500" />

                  {/* Quick Download Icon Button on Hover */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(photo);
                    }}
                    aria-label={`Download ${photo.alt}`}
                    title="Download photo"
                    className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-300 flex items-center justify-center cursor-pointer"
                  >
                    ↓
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Decorative Footer Symbol */}
        <ScrollReveal className="text-center text-rose-300 text-2xl pt-8">
          ❦
        </ScrollReveal>
      </div>

      {/* Full-Screen Photo Viewer with Download */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-stone-950/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[78vh] sm:h-[85vh] rounded-2xl overflow-hidden"
          >
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />

            {/* Minimal Counter Pill */}
            <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-black/50 text-white/90 text-xs tracking-widest">
              {selectedIndex + 1} / {prenupPhotos.length}
            </div>

            {/* Top-Right Controls: Download + Close */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              <button
                type="button"
                disabled={isDownloading}
                onClick={() => handleDownload(selectedPhoto)}
                className="px-4 py-2 rounded-full bg-rose-700 hover:bg-rose-800 disabled:opacity-60 text-white text-xs sm:text-sm font-medium shadow-md transition cursor-pointer"
              >
                {isDownloading ? "Downloading..." : "Download"}
              </button>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close photo viewer"
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-md flex items-center justify-center text-sm font-medium transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Prev / Next Navigation */}
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              ←
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}