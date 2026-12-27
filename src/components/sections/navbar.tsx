"use client";
import { useState, useEffect, useRef, type MouseEvent } from "react";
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
  const isManualScrollingRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  const cancelScrollAnimation = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    isManualScrollingRef.current = false;
  };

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
      if (isManualScrollingRef.current) return;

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

    const handleUserScrollIntent = () => {
      cancelScrollAnimation();
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleUserScrollIntent, { passive: true });
    window.addEventListener("touchstart", handleUserScrollIntent, {
      passive: true,
    });

    return () => {
      cancelScrollAnimation();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleUserScrollIntent);
      window.removeEventListener("touchstart", handleUserScrollIntent);
    };
  }, []);

  // 3. Smooth scroll saat menu navbar diklik (durasi sedikit lebih lambat & halus)
  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    item: (typeof navItems)[number],
  ) => {
    const sectionId = item.href.replace("#", "");
    const section = document.getElementById(sectionId);
    if (!section) return;

    e.preventDefault();
    cancelScrollAnimation();
    setActiveTab(item.label);

    const startY = window.scrollY;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const rawTargetY =
      sectionId === "home"
        ? 0
        : section.getBoundingClientRect().top + startY;
    const targetY = Math.min(Math.max(0, rawTargetY), maxScroll);
    const distance = targetY - startY;

    if (window.location.hash !== item.href) {
      window.history.pushState(null, "", item.href);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || Math.abs(distance) < 1) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      return;
    }

    isManualScrollingRef.current = true;
    const duration = Math.min(1500, Math.max(950, Math.abs(distance) * 0.5));
    let startTime: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (currentTime: number) => {
      if (startTime === null) {
        startTime = currentTime;
      }
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);

      window.scrollTo({
        top: startY + distance * easedProgress,
        behavior: "instant",
      });

      if (progress < 1) {
        rafIdRef.current = requestAnimationFrame(step);
      } else {
        rafIdRef.current = null;
        isManualScrollingRef.current = false;
      }
    };

    rafIdRef.current = requestAnimationFrame(step);
  };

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
                onClick={(e) => handleNavClick(e, item)}
                aria-current={activeTab === item.label ? "true" : undefined}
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
