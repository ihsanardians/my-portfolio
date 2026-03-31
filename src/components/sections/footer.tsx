import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/10 py-8 px-6 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        {/* Copyright */}
        <p className="text-gray-500 text-xs font-medium tracking-wider text-center md:text-left">
          &copy; {currentYear}{" "}
          <span className="text-white font-bold">Ihsan Ardiansyah</span>. All
          rights reserved.
        </p>

        {/* Social Links (Menggunakan Icon) */}
        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com/in/ihsanardiansyah" // Ganti dengan link aslimu
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-blue-400 transition-all duration-300 hover:-translate-y-1"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>

          <a
            href="https://github.com/ihsanardians" // Ganti dengan link aslimu
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </a>

          <a
            href="https://instagram.com/ihsanardians" // Ganti dengan link aslimu
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-pink-500 transition-all duration-300 hover:-translate-y-1"
            aria-label="Instagram"
          >
            <FaInstagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
