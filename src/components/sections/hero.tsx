"use client";
import { motion, useScroll, useTransform } from "framer-motion";
// Sesuaikan path import ini dengan lokasi file Particles kamu berada
import Particles from "@/components/reacbits/Particles";

export default function Hero() {
  const { scrollY } = useScroll();
  const firstName = "IHSAN".split("");
  const lastName = "ARDIANSYAH".split("");

  const y1 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      id="home"
      className="relative h-[100svh] w-full flex items-center justify-center bg-[#0a0a0a] overflow-hidden font-sans px-4"
    >
      {/* 1. BACKGROUND PARTICLES (Z-Index 0) */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Particles
          // Trik Fullstack: Gabungkan warna Putih dan Cyan agar menyatu dengan tema web kita!
          particleColors={["#ffffff", "#06b6d4"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* 2. FOREGROUND TEXT (Z-Index 10) */}
      {/* Tambahkan pointer-events-none agar efek hover mouse tembus ke partikel di belakang teks */}
      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 text-center flex flex-col items-center w-full pointer-events-none"
      >
        <div className="flex flex-col items-center leading-[0.9] md:leading-[0.8]">
          {/* Row 1: IHSAN */}
          <div className="flex justify-center flex-wrap max-w-full">
            {firstName.map((char, i) => (
              <motion.span
                key={`f-${i}`}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter"
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Row 2: ARDIANSYAH */}
          <div className="flex justify-center flex-wrap max-w-full">
            {lastName.map((char, i) => (
              <motion.span
                key={`l-${i}`}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: (firstName.length + i) * 0.08,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-cyan-500 tracking-tighter"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 sm:mt-8 md:mt-10 text-gray-300 text-xs sm:text-sm md:text-base tracking-[0.3em] sm:tracking-[0.6em] uppercase font-medium text-center px-4"
        >
          SOFTWARE <span className="text-white mx-1.5">•</span> ENGINEER
        </motion.p>
      </motion.div>
    </section>
  );
}
