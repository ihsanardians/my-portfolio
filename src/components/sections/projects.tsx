"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";

// Data Proyek
const PROJECTS = [
  {
    id: 1,
    title: "Website UMKM Order Makanan 'Kabita Food'",
    category: "Web Development",
    desc: "Proyek ini mencakup seluruh siklus hidup pengembangan sistem (SDLC) untuk UMKM 'Kabita Food'. meliputi tahap analisis kebutuhan untuk memahami proses bisnis, perancangan sistem (desain database dan arsitektur), manajemen proyek untuk memastikan progres berjalan sesuai jadwal, hingga tahap implementasi backend menggunakan Laravel. Saat ini, proyek masih dalam tahap pengembangan aktif dengan fokus pada penyempurnaan fitur backend menggunakan Laravel.",
    tech: ["PHP", "JavaScript", "CSS", "Bootstrap", "Laravel"],
    github: "https://github.com/ihsanardians/KabitaFoodOrder",
    demo: "#",
    image: "/kabita-food.png",
  },
  {
    id: 2,
    title: "Sistem Prediksi Cuaca Bi-LSTM",
    category: "Machine Learning",
    desc: "Membangun model Deep Learning menggunakan arsitektur Bidirectional Long Short-Term Memory (Bi-LSTM) untuk memprediksi data cuaca dengan tingkat akurasi tinggi.",
    tech: ["TensorFlow", "Python", "Pandas", "Colab"],
    github: "#",
    demo: "#",
    image:
      "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "E-Commerce Bisnis Percetakan",
    category: "Web Development",
    desc: "Platform web company profile dan pemesanan untuk bisnis percetakan. Dilengkapi dengan galeri produk dinamis dan sistem manajemen konten yang responsif.",
    tech: ["Next.js", "Tailwind CSS", "React"],
    github: "#",
    demo: "#",
    image:
      "https://images.unsplash.com/photo-1562601579-599dec564e06?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Sistem Undangan Pernikahan Digital",
    category: "Web Development",
    desc: "Aplikasi web generator undangan pernikahan digital dengan fitur RSVP realtime, galeri foto, dan kustomisasi tema menggunakan utility-first CSS.",
    tech: ["Laravel", "React", "Tailwind CSS"],
    github: "#",
    demo: "#",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Time Series: Prediksi Harga Emas",
    category: "Data Analyst",
    desc: "Analisis dan pemodelan data historis pergerakan harga emas menggunakan algoritma LSTM untuk menemukan pola tren investasi masa depan.",
    tech: ["Python", "Scikit-Learn", "Matplotlib"],
    github: "#",
    demo: "#",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "CNN Image Classification",
    category: "Machine Learning",
    desc: "Melatih model Convolutional Neural Network (CNN) untuk mengklasifikasikan dataset gambar kompleks ke dalam berbagai kategori dengan presisi tinggi.",
    tech: ["TensorFlow", "Keras", "Python"],
    github: "#",
    demo: "#",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop",
  },
];

const CATEGORIES = [
  "All",
  "Web Development",
  "Machine Learning",
  "Data Analyst",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0a0a0a] py-32 px-6 md:px-20 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-cyan-500 font-bold tracking-[0.3em] uppercase text-sm mb-4">
            Portfolio
          </h2>
          <h3 className="text-white text-4xl md:text-5xl font-black mb-10 text-center">
            Featured <span className="text-gray-500 font-light">Work.</span>
          </h3>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 border 
                  ${
                    activeFilter === cat
                      ? "bg-white text-black border-white"
                      : "bg-transparent text-gray-500 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid dengan Animasi Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                key={project.id}
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-colors flex flex-col"
              >
                {/* Image Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden bg-[#111]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  {/* Overlay Category Tag */}
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[9px] font-bold text-cyan-400 tracking-widest uppercase">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-white font-bold text-xl mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[10px] text-gray-400 uppercase tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/10 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
                    >
                      <GitBranch className="w-4 h-4" /> Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-cyan-400 transition-colors uppercase tracking-widest ml-auto"
                    >
                      Live Preview <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
