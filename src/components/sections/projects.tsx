"use client";
import { SetStateAction, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, X } from "lucide-react"; // Tambah icon X untuk close modal

// Define types
interface Project {
  id: number;
  title: string;
  category: string;
  desc: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

// Data Proyek
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Sistem Informasi dan PPDB Madrasah",
    category: "Web Development",
    desc: "Proyek ini adalah Sistem Informasi dan portal Penerimaan Peserta Didik Baru (PPDB) terintegrasi yang dibangun khusus untuk lembaga TPQ dan MDTU Baiturrahim. Aplikasi ini bertujuan untuk mendigitalisasi profil madrasah, memfasilitasi program kemitraan (donasi), serta memudahkan proses pendaftaran santri baru secara online. Di balik antarmuka publiknya yang interaktif, terdapat Dasbor Admin yang komprehensif untuk mengelola data master (guru dan santri) serta mengatur status buka-tutup pendaftaran secara dinamis. Sistem full-stack ini dikembangkan menggunakan framework Laravel dan database MySQL pada sisi backend, berpadu dengan Tailwind CSS dan JavaScript untuk menghasilkan frontend yang modern, elegan, dan mobile-friendly.",
    tech: ["PHP", "JavaScript", "CSS", "Tailwind CSS", "Laravel"],
    github: "https://github.com/ihsanardians/madrasah",
    demo: "https://hbaiturrahim.my.id",
    image: "/madrasah.png",
  },
  {
    id: 2,
    title: "Web Profil Percetakan 'Anjun Jaya'",
    category: "Web Development",
    desc: `Proyek ini lahir dari kebutuhan nyata sebuah UMKM percetakan yang ingin tampil lebih profesional di hadapan klien mereka.

          Saya merancang dan membangun website ini menggunakan React, Next.js, dan Tailwind CSS dengan pendekatan desain yang simpel. Website ini dilengkapi navigasi lengkap Beranda, Produk, Tentang Kami, dan Kontak serta fitur pemesanan langsung via WhatsApp.`,
    tech: ["React", "Next.js", "Tailwind CSS"],
    github: "https://github.com/ihsanardians/percetakan",
    demo: "https://anjunjaya.vercel.app",
    image: "/percetakan.png",
  },
  {
    id: 3,
    title: "Portal Pegawai Internal 'PT. Buharum'",
    category: "Web Development",
    desc: `Proyek ini dikerjakan selama masa magang di Pimpinan Wilayah Muhammadiyah Yogyakarta, dengan tujuan mendigitalisasi operasional HR pada PT. Buharum, perusahaan yang bergerak di bidang outsourcing. 
          Sistem ini dirancang untuk menggantikan proses manual dalam tiga area utama: presensi pegawai, penggajian, dan pelaporan aktivitas kemuhammadiyahan — semua terintegrasi dalam satu platform yang efisien.
          Dibangun dengan stack teknologi PHP, Laravel, JavaScript, CSS, React, dan Tailwind CSS, portal ini bersifat internal dan eksklusif hanya untuk pegawai PT. Buharum. Karena menyangkut data sensitif perusahaan, tautan akses dan sumber kode tidak dipublikasikan secara umum.`,
    tech: ["Laravel", "Tailwind CSS", "React"],
    github: "#",
    demo: "#",
    image: "/buharum.png",
  },
  {
    id: 4,
    title: "Prediksi Suhu Menggunakan LSTM",
    category: "Machine Learning",
    desc: `Proyek ini dikembangkan sebagai bagian dari mata kuliah Kapita Selekta Prediktif Time Series, dengan fokus membangun model forecasting suhu udara untuk 7 hari ke depan menggunakan arsitektur LSTM (Long Short-Term Memory) — salah satu jenis jaringan saraf tiruan yang dirancang khusus untuk memahami pola dalam data berbasis waktu.
          Dataset yang digunakan bersumber dari Kaggle, berisi data cuaca Amerika Serikat tahun 2020 yang mencakup berbagai variabel atmosfer seperti suhu udara, kelembapan, pola angin, radiasi matahari, dan curah hujan.
          Hasil performa model:

          RMSE: 0.152 — Rata-rata selisih antara suhu yang diprediksi model dengan suhu sebenarnya hanya sekitar 0.15 derajat. Semakin kecil angka ini, semakin akurat prediksinya.
          MAE: 0.101 — Rata-rata kesalahan absolut prediksi juga sangat kecil, artinya model jarang meleset jauh dari nilai aktual.

          Secara sederhana: model ini mampu memprediksi suhu dengan tingkat kesalahan yang sangat rendah, hampir seperti menebak cuaca besok dan ternyata hanya meleset sepersekian derajat.`,
    tech: [
      "Python",
      "Pandas",
      "Numpy",
      "Matplotlib",
      "TensorFlow",
      "Scikit-Learn",
    ],
    github: "#",
    demo: "https://colab.research.google.com/drive/1tHZWA3i_Rrn_qigPg9qsRt55acWZneEa?usp=sharing",
    image: "/prediksi-suhu.png",
  },
  {
    id: 5,
    title: "Klasifikasi Gender dengan CNN",
    category: "Machine Learning",
    desc: `Proyek ini merupakan tugas akhir mata kuliah Deep Learning, di mana saya membangun model computer vision yang mampu mengklasifikasikan gender seseorang Pria atau Wanita hanya berdasarkan gambar wajah, menggunakan arsitektur CNN (Convolutional Neural Network).
          Bagaimana cara membaca hasilnya?
          Confusion matrix di atas menunjukkan seberapa tepat model dalam membuat prediksi terhadap 2.000 data uji:
          
          Dari total 2.000 gambar, model berhasil menebak dengan benar sebanyak 1.776 gambar (akurasi 89%). Hanya 224 prediksi yang meleset, sebagian besar terjadi saat wajah wanita diprediksi sebagai pria.
          Performa per kategori:

          Pria — Presisi 85%, Recall 95% → Model sangat baik mengenali wajah pria dan jarang melewatkan satu pun.
          Wanita — Presisi 93%, Recall 82% → Ketika model menyebut seseorang wanita, prediksinya hampir selalu benar.

          Secara keseluruhan, model ini mencapai F1-Score rata-rata 0.89, menandakan keseimbangan yang baik antara ketepatan dan kelengkapan prediksi di kedua kelas.`,
    tech: ["Python", "TensorFlow", "Sklearn", "seaborn", "Matplotlib"],
    github: "#",
    demo: "https://colab.research.google.com/drive/1k_Fl7GysllAE84IBmMCgsbCi4N8tHLTk?usp=sharing",
    image: "/klasifikasi-gender.png",
  },
  {
    id: 6,
    title: "Website Pemesanan Makanan 'Kabita Food'",
    category: "Web Development",
    desc: `Proyek ini dikembangkan dalam rangka mata kuliah Manajemen Proyek Teknologi Informasi, dengan klien nyata: sebuah UMKM kuliner di daerah Sukabumi yang menghadapi masalah antrian panjang saat jam ramai.
          Solusinya sederhana namun efektif, sebuah website pemesanan yang link-nya dikonversi menjadi QR Code dan dipasang di setiap meja. Pelanggan cukup scan, pilih menu, dan pesan tanpa perlu berdiri mengantri.
          Alur penggunaan dirancang semudah mungkin:
          Pilih Menu → Keranjang → Pembayaran → Nomor Antrian
          Dibangun menggunakan Laravel, JavaScript, CSS, dan Bootstrap, tampilan website sengaja dibuat ringkas dan fokus tidak ada distraksi, semua diarahkan pada satu tujuan utama: mempercepat proses pemesanan.`,
    tech: ["PHP", "JavaScript", "CSS", "Bootstrap", "Laravel"],
    github: "https://github.com/ihsanardians/KabitaFoodOrder",
    demo: "https://kabitafood.store",
    image: "/kabita-food.png",
  },
  {
    id: 7,
    title: "Website Portofolio Pribadi",
    category: "Web Development",
    desc: `Website ini adalah ruang digital yang saya bangun untuk merepresentasikan diri saya secara profesional, merangkum perjalanan, kemampuan, dan proyek-proyek yang pernah saya kerjakan dalam satu tempat yang mudah diakses.
          Dibangun menggunakan React, Next.js, dan Tailwind CSS, website ini dirancang agar tampil bersih, cepat, dan responsif di berbagai perangkat.
          Dan ya — website yang sedang kamu baca ini adalah hasilnya.`,
    tech: ["React", "Next.js", "Tailwind CSS"],
    github: "https://github.com/ihsanardians/my-portfolio",
    demo: "#",
    image: "/portofolio.png",
  },
  {
    id: 8,
    title: "Dashboard Influencer Instagram",
    category: "Data Analyst",
    desc: `Proyek ini merupakan tugas akhir mata kuliah Visualisasi Data, dibangun menggunakan Tableau dengan dataset influencer Instagram global yang bersumber dari Kaggle.
          Dashboard ini dirancang untuk menjawab satu pertanyaan besar: siapa saja yang benar-benar mendominasi Instagram, dan dari mana mereka berasal?
          Insight yang bisa dibaca dari gambar dashboard di atas:
          🌍 Sebaran Geografis — Amerika Serikat mendominasi jumlah influencer terbanyak, diikuti Indonesia dengan 7 influencer yang masuk peta global — angka yang cukup membanggakan di antara negara-negara lain.
          👥 Followers Terbanyak — Cristiano Ronaldo memimpin jauh dengan 485 juta followers, diikuti Kylie Jenner (370 juta) dan Selena Gomez (348 juta). Angka ini menggambarkan betapa masifnya jangkauan seorang atlet sepak bola di luar lapangan.
          ⭐ Influence Score — Menariknya, jumlah followers tidak selalu berbanding lurus dengan pengaruh. Selena Gomez justru menempati skor pengaruh tertinggi (93), melampaui Cristiano yang "hanya" meraih 92 — menunjukkan bahwa kualitas engagement lebih menentukan pengaruh nyata dibanding sekadar angka followers.`,
    tech: ["Python", "Tableau"],
    github: "#",
    demo: "https://public.tableau.com/shared/P8Y9XTJ8H?:display_count=n&:origin=viz_share_link",
    image: "/dashboard-influencer.png",
  },
  {
    id: 9,
    title: "Website Portal Berita",
    category: "Web Development",
    desc: `Proyek ini adalah tugas akhir mata kuliah Pemrograman Web Dinamis dan tantangan utamanya adalah membangun sebuah portal berita yang fungsional tanpa menggunakan framework apapun, murni dari nol menggunakan HTML, CSS, JavaScript, dan MySQL.
          Hasilnya adalah portal berita yang bekerja layaknya media online sungguhan, dilengkapi fitur-fitur yang relevan:

          - Tampilan portal berita yang informatif dan terstruktur
          - Running text untuk berita terkini yang bergerak dinamis
          - Mode Admin dengan fitur CRUD lengkap tambah, edit, hapus, dan kelola berita secara penuh

          Proyek ini menjadi bukti bahwa pemahaman mendalam terhadap teknologi dasar web justru membangun fondasi yang lebih kuat sebelum beralih ke framework modern.`,
    tech: ["HTML", "CSS", "MySQL"],
    github: "https://github.com/ihsanardians/diginews",
    demo: "#",
    image: "/portal-berita.png",
  },
];

const CATEGORIES = [
  "All",
  "Web Development",
  "Machine Learning",
  "Data Analyst",
];

// --- KOMPONEN MODAL POP-UP ---
const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()} // Supaya klik area dalam modal nggak nutup modalnya
          className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#0a0a0a] rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
        >
          {/* Tombol Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black text-gray-400 hover:text-white rounded-full transition-all border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Area Konten Scrollable */}
          <div className="overflow-y-auto w-full custom-scrollbar">
            {/* Cover Image */}
            <div className="w-full h-64 sm:h-80 bg-[#111] shrink-0 relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute bottom-4 left-6 bg-black/70 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-cyan-400 tracking-widest uppercase">
                {project.category}
              </div>
            </div>

            {/* Detail Konten */}
            <div className="p-6 md:p-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                {project.title}
              </h3>

              <div className="flex flex-col gap-4 mb-6 sm:mb-8">
                {project.desc.split("\n").map((paragraf, index) => {
                  // Abaikan baris kosong agar gap tidak jadi dobel
                  if (paragraf.trim() === "") return null;

                  return (
                    <p
                      key={index}
                      className="text-gray-300 leading-relaxed text-sm md:text-base text-justify"
                    >
                      {paragraf}
                    </p>
                  );
                })}
              </div>

              {/* Tech Stack */}
              <div className="mb-8">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded text-xs text-cyan-400 tracking-wider font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-white text-black text-sm font-bold rounded-lg hover:bg-gray-200 transition-colors uppercase tracking-widest"
                >
                  <GitBranch className="w-4 h-4" /> View Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-transparent text-white border border-white/20 text-sm font-bold rounded-lg hover:bg-white/5 transition-colors uppercase tracking-widest"
                >
                  Live Demo <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// --- KOMPONEN UTAMA ---
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  // 1. STATE MODAL SEKARANG ADA DI DALAM SINI
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleBukaModal = (data: Project) => {
    setSelectedProject(data);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden"; // Kunci scroll background

    // Sembunyikan navbar (Asumsi navbarmu menggunakan tag <nav> atau <header>)
    const navbar =
      document.querySelector("nav") || document.querySelector("header");
    if (navbar) {
      navbar.style.display = "none";
    }
  };

  const handleTutupModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    document.body.style.overflow = "unset"; // Buka scroll background

    // Munculkan navbar kembali
    const navbar =
      document.querySelector("nav") || document.querySelector("header");
    if (navbar) {
      navbar.style.display = ""; // Menghapus style inline agar kembali ke default class Tailwind-nya
    }
  };

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0a0a0a] py-32 px-6 md:px-20 border-t border-white/5 relative"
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
                onClick={() => handleBukaModal(project)} // 2. TRIGGER MODAL SAAT CARD DIKLIK
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-colors flex flex-col cursor-pointer"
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
                      onClick={(e) => e.stopPropagation()} // 3. MENCEGAH MODAL TERBUKA JIKA KLIK TOMBOL INI
                      className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
                    >
                      <GitBranch className="w-4 h-4" /> Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()} // 3. MENCEGAH MODAL TERBUKA JIKA KLIK TOMBOL INI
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

      {/* 4. RENDER MODAL DI SINI */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleTutupModal}
        project={selectedProject}
      />
    </section>
  );
}
