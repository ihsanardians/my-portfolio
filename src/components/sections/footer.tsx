export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/10 py-8 px-6 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-gray-500 text-xs font-medium tracking-wider">
          &copy; {currentYear}{" "}
          <span className="text-white font-bold">Ihsan Ardiansyah</span>. All
          rights reserved.
        </p>

        {/* Social Links (Ganti URL dengan link aslimu) */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-gray-500 hover:text-cyan-400 text-xs font-bold tracking-widest uppercase transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-cyan-400 text-xs font-bold tracking-widest uppercase transition-colors"
          >
            GitHub
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-cyan-400 text-xs font-bold tracking-widest uppercase transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
