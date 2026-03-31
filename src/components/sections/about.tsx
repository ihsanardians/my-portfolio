"use client";
import { motion } from "framer-motion";
import { GraduationCap, Code2, Wrench } from "lucide-react";
// Impor ProfileCard sesuai lokasi filemu
import ProfileCard from "../reacbits/ProfileCard";

export default function About() {
  const education = [
    {
      school: "Universitas Ahmad Dahlan",
      degree: "S1 Informatika",
      year: "2022 - Sekarang",
    },
    {
      school: "SMA Negeri 7 Kota Cirebon",
      degree: "IPA",
      year: "2019 - 2022",
    },
  ];

  const skills = [
    { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
    { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/ffffff" },
    { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
    { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
    {
      name: "TensorFlow",
      icon: "https://cdn.simpleicons.org/tensorflow/FF6F00",
    },
    {
      name: "Tailwind",
      icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    },
  ];

  const tools = [
    { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" },
    { name: "Blender", icon: "https://cdn.simpleicons.org/blender/F5792A" },
    { name: "Tableau", icon: "https://cdn.simpleicons.org/tableau/E97627" },
    { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
  ];

  return (
    <section
      id="about"
      className="min-h-screen bg-[#0a0a0a] py-32 px-6 md:px-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* BAGIAN ATAS: Deskripsi & Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center mb-24">
          {/* Kiri: Narasi */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="text-cyan-500 text-5xl font-black tracking-[0.3em] uppercase leading-tight">
              About Me
            </h2>
            {/* <h3 className="text-white text-5xl font-black leading-tight">
              Ihsan Ardiansyah. <br />{" "}
              <span className="text-gray-500 text-3xl">
                Software Engineer & Student.
              </span>
            </h3> */}
            <p className="text-gray-400 text-lg leading-relaxed text-justify">
              Saya adalah seorang mahasiswa semester 8 dari program studi
              Informatika di Universitas Ahmad Dahlan. Dengan IPK sementara
              3.80, saya memiliki keterampilan dalam membuat website, serta
              paham mendalam mengenai Machine Learning Engineer, Data Analis,
              Software Engineer, Web Development, serta UI/UX. Dikenal sebagai
              pribadi yang pekerja keras, teliti, dan memiliki kemampuan
              berpikir kritis dalam memecahkan masalah. Terbukti mampu mengelola
              waktu dengan baik serta dapat diandalkan untuk bekerja secara
              mandiri maupun kolaboratif dalam tim, serta memiliki dedikasi
              tinggi untuk belajar dan berkembang , serta siap untuk
              berkontribusi secara positif dalam lingkungan akademik maupun
              profesional.{" "}
            </p>
          </motion.div>

          {/* Kanan: Profile Card ReactBits */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-[320px]">
              <ProfileCard
                name="Ihsan Ardiansyah"
                title="Software Engineer"
                avatarUrl="/foto.png"
                showUserInfo={false}
                enableTilt={true}
                enableMobileTilt={true}
                onContactClick={() => console.log("Contact clicked")}
                behindGlowColor="rgba(125, 190, 255, 0.67)"
                iconUrl="/iconpattern.png"
                behindGlowEnabled
                innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
              />
            </div>
          </motion.div>
        </div>

        {/* BAGIAN BAWAH: Pendidikan & Skills */}
        {/* BAGIAN BAWAH: Pendidikan & Skills */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-white/10 pt-20">
          {/* KIRI: Pendidikan (Timeline Design) - Makan 5 Kolom */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-cyan-500" />
              <h4 className="text-white font-bold text-xl uppercase tracking-widest">
                Pendidikan
              </h4>
            </div>

            {/* Timeline Container */}
            <div className="relative border-l-2 border-dashed border-white/20 ml-3 space-y-8 pb-4">
              {/* Item 1: Universitas */}
              <div className="relative pl-8">
                {/* Dot Indicator */}
                <div className="absolute w-4 h-4 bg-[#0a0a0a] border-2 border-cyan-500 rounded-full -left-[9px] top-1.5 shadow-[0_0_10px_rgba(0,255,255,0.5)]"></div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-colors">
                  <p className="text-white font-bold text-lg">
                    Universitas Ahmad Dahlan
                  </p>
                  <p className="text-cyan-500 text-sm font-medium mt-1">
                    S1 Informatika
                  </p>
                  <p className="text-gray-500 text-xs mt-2">2022 - Sekarang</p>
                </div>
              </div>

              {/* Item 2: SMA */}
              <div className="relative pl-8">
                {/* Dot Indicator */}
                <div className="absolute w-4 h-4 bg-[#0a0a0a] border-2 border-white/50 rounded-full -left-[9px] top-1.5"></div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-colors">
                  <p className="text-white font-bold text-lg">
                    SMA Negeri 7 Kota Cirebon
                  </p>
                  <p className="text-cyan-500 text-sm font-medium mt-1">IPA</p>
                  <p className="text-gray-500 text-xs mt-2">2019 - 2022</p>
                </div>
              </div>
            </div>
          </div>

          {/* KANAN: Skills & Tools - Makan 7 Kolom */}
          <div className="md:col-span-7 space-y-12">
            {/* 1. Bahasa Pemrograman */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Code2 className="text-cyan-500 w-5 h-5" />
                <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                  Languages
                </h4>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "C++", icon: "cplusplus/00599C" },
                  { name: "PHP", icon: "php/777BB4" },
                  { name: "JavaScript", icon: "javascript/F7DF1E" },
                  { name: "HTML", icon: "html5/E34F26" },
                  { name: "CSS", icon: "css3/1572B6" },
                  { name: "Python", icon: "python/3776AB" },
                ].map((skill, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors tooltip">
                      <img
                        src={`https://cdn.simpleicons.org/${skill.icon}`}
                        alt={skill.name}
                        className="w-6 h-6 opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                      />
                    </div>
                    <span className="text-[9px] text-gray-500 uppercase tracking-tighter">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Frameworks & Libraries */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="text-cyan-500 w-5 h-5" />
                <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                  Frameworks & Libraries
                </h4>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "Laravel", icon: "laravel/FF2D20" },
                  { name: "Next.js", icon: "nextdotjs/ffffff" },
                  { name: "React", icon: "react/61DAFB" },
                  { name: "Bootstrap", icon: "bootstrap/7952B3" },
                  { name: "Tailwind", icon: "tailwindcss/06B6D4" },
                  { name: "MySQL", icon: "mysql/4479A1" },
                  { name: "TensorFlow", icon: "tensorflow/FF6F00" },
                  { name: "Pandas", icon: "pandas/150458" },
                  { name: "Scikit-Learn", icon: "scikitlearn/F7931E" },
                ].map((skill, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
                      <img
                        src={`https://cdn.simpleicons.org/${skill.icon}`}
                        alt={skill.name}
                        className="w-6 h-6 opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                      />
                    </div>
                    <span className="text-[9px] text-gray-500 uppercase tracking-tighter">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Tools */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="text-gray-500 w-5 h-5" />
                <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                  Tools & Environment
                </h4>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "Git", icon: "git/F05032" },
                  { name: "GitHub", icon: "github/ffffff" },
                  { name: "VS Code", icon: "visualstudiocode/007ACC" },
                  { name: "Colab", icon: "googlecolab/F9AB00" },
                  { name: "Laragon", icon: "apache/D22128" }, // Menggunakan icon server sbg representasi Laragon
                  { name: "Excel", icon: "microsoftexcel/217346" },
                  { name: "Tableau", icon: "tableau/E97627" },
                ].map((tool, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-10 h-10 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
                      <img
                        src={`https://cdn.simpleicons.org/${tool.icon}`}
                        alt={tool.name}
                        className="w-5 h-5 grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 transition-all"
                      />
                    </div>
                    <span className="text-[9px] text-gray-600 uppercase tracking-tighter">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
