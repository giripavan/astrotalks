import React from "react";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen overflow-hidden">

      {/* 🌌 Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/src/assets/Images/bg.png')" }}
      ></div>

      {/* 🌟 Gold Radial Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(255,200,90,0.25) 0%, rgba(0,0,0,0.7) 60%)",
        }}
      ></div>

      {/* 🌙 Soft Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.75) 90%)",
        }}
      ></div>

      {/* ✨ STAR PARTICLES (Tailwind CSS only) */}
      <div className="pointer-events-none absolute inset-0">
        <span className="star absolute top-10 left-20 w-1 h-1 bg-yellow-300 rounded-full animate-ping"></span>
        <span className="star absolute top-1/3 right-28 w-1 h-1 bg-yellow-400 rounded-full animate-pulse"></span>
        <span className="star absolute bottom-20 left-1/4 w-1 h-1 bg-yellow-300 rounded-full animate-ping"></span>
        <span className="star absolute top-[55%] left-[18%] w-1 h-1 bg-yellow-300 rounded-full animate-pulse"></span>
        <span className="star absolute bottom-28 right-16 w-1 h-1 bg-yellow-400 rounded-full animate-ping"></span>
      </div>

      {/* 🔮 CHAKRA ANIMATION (spin + pulse) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <img
          src="/src/assets/Images/astrology.webp"
          alt="chakra"
          className="
            w-[280px] md:w-[350px] 
            drop-shadow-[0_0_25px_rgba(255,200,90,0.65)]
            animate-[spin_22s_linear_infinite, pulse_4s_ease_in_out_infinite]
          "
          style={{
            filter: "drop-shadow(0px 0px 35px rgba(255,180,70,0.5))",
          }}
        />
      </div>

      {/* 💬 Center Content */}
      <section className="relative z-20 flex items-center justify-center h-screen px-6">
        <div className="max-w-3xl text-center">

          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-serif drop-shadow-[0_4px_25px_rgba(0,0,0,0.8)]">
            Get Clarity, Guidance and Peace of Mind
          </h1>

          <p className="mt-4 text-[#ffe9b8] opacity-90 text-sm md:text-base">
            Your journey isn’t random — it’s written in the stars.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              className="
                px-7 py-3 rounded-full font-semibold text-black 
                bg-gradient-to-r from-[#c8902c] to-[#f5cf82]
                shadow-[0_8px_28px_rgba(248,197,95,0.4)]
                hover:scale-[1.04] transition transform
              "
            >
              Explore Our Service
            </button>
          </div>
        </div>
      </section>

      {/* ✨ Bottom Glow */}
      <div
        className="absolute left-0 right-0 bottom-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(0deg, rgba(8,4,0,0.9) 0%, rgba(249,185,72,0.18) 50%, transparent 100%)",
          filter: "blur(18px)",
        }}
      ></div>

      <span className="sr-only">Astrology hero section</span>
    </main>
  );
}
