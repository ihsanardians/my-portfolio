"use client";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  const contactLinks = [
    {
      name: "Email",
      value: "ardiansyahihsan01@gmail.com",
      link: "mailto:ardiansyahihsan01@gmail.com",
      icon: FaEnvelope,
      color: "group-hover:text-red-400",
      borderColor: "group-hover:border-red-400/50",
    },
    {
      name: "WhatsApp",
      value: "+62 877-3341-8008",
      link: "https://wa.me/6287733418008", // Ganti dengan nomormu (tanpa + dan spasi)
      icon: FaWhatsapp,
      color: "group-hover:text-green-400",
      borderColor: "group-hover:border-green-400/50",
    },
    {
      name: "LinkedIn",
      value: "Ihsan Ardiansyah",
      link: "https://linkedin.com/in/ihsanardiansyah/",
      icon: FaLinkedin,
      color: "group-hover:text-blue-400",
      borderColor: "group-hover:border-blue-400/50",
    },
    {
      name: "GitHub",
      value: "github.com/ihsanardians",
      link: "https://github.com/ihsanardians",
      icon: FaGithub,
      color: "group-hover:text-white",
      borderColor: "group-hover:border-white/50",
    },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0a0a0a] py-32 px-4 md:px-20 border-t border-white/5 relative overflow-hidden"
    >
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-12">
          {/* KIRI: Bento Grid Contact Links (Makan 5 Kolom) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 h-full"
          >
            {contactLinks.map((contact, i) => (
              <a
                key={i}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col justify-center items-center text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${contact.borderColor}`}
              >
                <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center mb-4 transition-colors">
                  <contact.icon
                    className={`w-6 h-6 text-gray-400 transition-colors ${contact.color}`}
                  />
                </div>
                <h4 className="text-white font-bold tracking-widest uppercase text-[10px] mb-2">
                  {contact.name}
                </h4>
                <p className="text-gray-400 text-xs font-medium group-hover:text-gray-200 transition-colors">
                  {contact.value}
                </p>
              </a>
            ))}
          </motion.div>

          {/* KANAN: Glassmorphism Form (Makan 7 Kolom) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7"
          >
            {/* KUNCI INTEGRASI EMAIL: 
              Ganti URL action di bawah ini dengan URL endpoint dari Formspree atau Web3Forms 
            */}
            <form
              action="https://formspree.io/f/mykbjzpw"
              method="POST"
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col gap-6 shadow-2xl relative overflow-hidden group"
            >
              {/* Efek Garis Glow Berjalan (Opsional untuk estetika) */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest font-bold ml-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="name" // Penting untuk Formspree
                    required
                    placeholder="John Doe"
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500 focus:bg-black/60 transition-all placeholder:text-gray-600"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest font-bold ml-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email" // Penting untuk Formspree
                    required
                    placeholder="john@example.com"
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500 focus:bg-black/60 transition-all placeholder:text-gray-600"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest font-bold ml-1">
                  Pesan
                </label>
                <textarea
                  name="message" // Penting untuk Formspree
                  rows={5}
                  required
                  placeholder="Ceritakan tentang proyek atau peluang yang ingin Anda diskusikan..."
                  className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500 focus:bg-black/60 transition-all resize-none placeholder:text-gray-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black font-bold uppercase tracking-widest text-xs py-4 rounded-xl mt-2 flex items-center justify-center gap-2 hover:bg-cyan-400 hover:scale-[1.02] active:scale-95 transition-all duration-300"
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
