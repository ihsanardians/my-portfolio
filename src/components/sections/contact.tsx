"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0a0a0a] py-32 px-6 md:px-20 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-cyan-500 font-bold tracking-[0.3em] uppercase text-sm mb-4">
            Let's Connect
          </h2>
          <h3 className="text-white text-4xl md:text-5xl font-black mb-6">
            Punya Ide Proyek? <br />{" "}
            <span className="text-gray-500 font-light">
              Mari Kita Diskusikan.
            </span>
          </h3>
          <p className="text-gray-400 max-w-2xl">
            Saya selalu terbuka untuk mendiskusikan peluang kerja, kolaborasi
            proyek, atau sekadar berbagi wawasan seputar Machine Learning dan
            Web Development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
          {/* KIRI: Informasi Kontak (Makan 5 Kolom) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex flex-col gap-8 h-full justify-center">
              {/* Lokasi */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-black/50 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors shrink-0">
                  <MapPin className="text-cyan-500 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-1">
                    Lokasi
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Yogyakarta, Indonesia <br /> (Open for Remote Work)
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-black/50 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors shrink-0">
                  <Mail className="text-cyan-500 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-1">
                    Email
                  </h4>
                  <a
                    href="mailto:emailkamu@gmail.com"
                    className="text-gray-400 text-sm hover:text-cyan-400 transition-colors"
                  >
                    emailkamu@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* KANAN: Form Kontak (Makan 7 Kolom) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <form className="bg-white/5 border border-white/10 p-8 rounded-2xl flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest font-bold ml-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest font-bold ml-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest font-bold ml-1">
                  Pesan
                </label>
                <textarea
                  rows={5}
                  placeholder="Ceritakan tentang ide proyek Anda..."
                  className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="button" // Ganti type="submit" nanti jika form sudah dihubungkan ke backend/EmailJS
                className="bg-white text-black font-bold uppercase tracking-widest text-xs py-4 rounded-xl mt-2 flex items-center justify-center gap-2 hover:bg-cyan-400 transition-colors"
              >
                Kirim Pesan <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
