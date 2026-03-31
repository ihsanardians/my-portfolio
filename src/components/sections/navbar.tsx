"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";

const navItems = [
  // Pastikan ID ini sama persis dengan atribut id="" di tiap section HTML kamu
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");

  // 1. Munculkan Navbar hanya jika scroll lewat dari 400px
  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > 400) setVisible(true);
      else setVisible(false);
    });
  }, [scrollY]);

  // 2. Logika ScrollSpy (Otomatis ganti tab saat scroll)
  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "HOME"; // Default di atas

      // Cek satu-satu posisi tiap section
      navItems.forEach((item) => {
        const sectionId = item.href.replace("#", "");
        const section = document.getElementById(sectionId);

        if (section) {
          const sectionTop = section.offsetTop;
          // Angka 200 adalah offset toleransi agar tab pindah sebelum menyentuh ujung banget
          if (window.scrollY >= sectionTop - 200) {
            currentSection = item.label;
          }
        }
      });

      // Update state jika berubah
      setActiveTab(currentSection);
    };

    // Dengarkan event scroll
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "circOut" }}
          className="fixed top-6 z-[1000] w-full flex justify-center px-4"
        >
          <nav className="bg-[#0a0a0a]/80 backdrop-blur-md rounded-full p-1.5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveTab(item.label)}
                className={`relative rounded-full px-6 py-2.5 text-[10px] font-bold tracking-widest uppercase transition-colors duration-300 no-underline 
                  ${activeTab === item.label ? "text-[#0a0a0a]" : "text-white hover:text-cyan-400"}`}
              >
                {activeTab === item.label && (
                  <motion.span
                    layoutId="bubble"
                    className="absolute inset-0 z-0 bg-white rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
