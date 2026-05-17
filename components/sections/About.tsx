"use client";

import { motion } from "framer-motion";
import { Code2, GraduationCap, Briefcase, Users } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";

const highlights = [
  { icon: Briefcase, value: "5+", label: "Tahun Pengalaman", color: "text-primary" },
  { icon: Code2, value: "13+", label: "Proyek Nyata", color: "text-accent" },
  { icon: GraduationCap, value: "3.48", label: "IPK / 4.0", color: "text-yellow-500" },
  { icon: Users, value: "100+", label: "Siswa Diajarkan", color: "text-purple-500" },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-section-alt">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            id="about"
            title="Tentang Saya"
            subtitle="Perjalanan saya sebagai engineer dan educator"
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Photo & Highlights */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="flex flex-col items-center lg:items-start gap-8">
              {/* Photo */}
              <div className="relative">
                <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-primary to-accent p-1">
                  <div className="w-full h-full rounded-2xl bg-card-bg flex items-center justify-center overflow-hidden">
                    <div className="text-6xl">👨‍💻</div>
                  </div>
                </div>
                {/* Decorative dots */}
                <div className="absolute -top-3 -right-3 w-16 h-16 grid grid-cols-3 gap-1.5 opacity-30">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-primary" />
                  ))}
                </div>
              </div>

              {/* Highlight Stats */}
              <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                {highlights.map(({ icon: Icon, value, label, color }, i) => (
                  <motion.div
                    key={label}
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-card-bg border border-card-border"
                  >
                    <div className={`p-2 rounded-lg bg-badge-bg ${color}`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="text-lg font-bold font-heading text-foreground">{value}</div>
                      <div className="text-xs text-foreground-muted">{label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Bio */}
          <ScrollReveal direction="right" className="lg:col-span-3 space-y-5">
            <p className="text-foreground-muted leading-relaxed text-base md:text-lg">
              Saya <span className="text-foreground font-semibold">Mohammad Fauzan Alhafizh</span>, 
              seorang <span className="text-primary font-semibold">Advanced IT Teacher</span> di Koding Next Cilegon 
              dan <span className="text-accent font-semibold">Full-Stack Engineer</span> dengan lebih dari 5 tahun 
              pengalaman di pengembangan web dan mobile.
            </p>

            <p className="text-foreground-muted leading-relaxed text-base md:text-lg">
              Perjalanan profesional saya dimulai dari mendalami{" "}
              <span className="text-foreground font-medium">backend development</span> menggunakan NestJS dan Laravel, 
              lalu berkembang ke pengembangan fullstack dengan Next.js, React Native, dan Flutter. 
              Saya memiliki track record{" "}
              <span className="text-foreground font-medium">13+ proyek nyata</span>, termasuk pengembangan API 
              transportasi online dan portal data pemerintah.
            </p>

            <p className="text-foreground-muted leading-relaxed text-base md:text-lg">
              Sebagai Backend Software Engineer di <span className="text-foreground font-medium">PT. Mahira Kreasi Indonesia</span>, 
              saya bertanggung jawab atas arsitektur API, integrasi payment gateway, dan deployment ke VPS. 
              Kini, saya menggabungkan keahlian teknis dengan passion mengajar di Koding Next Cilegon, 
              merancang kurikulum IT berbasis{" "}
              <span className="text-foreground font-medium">project-based learning</span>.
            </p>

            <p className="text-foreground-muted leading-relaxed text-base md:text-lg">
              Saya percaya bahwa kombinasi antara kemampuan membangun software dan kemampuan mengajarkannya 
              adalah kekuatan unik. Misi saya adalah memberdayakan generasi baru developer melalui{" "}
              <span className="text-foreground font-medium">pendidikan yang terstruktur dan relevan</span> 
              {" "}dengan industri.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Backend Engineering", "Fullstack Development", "IT Education", "Project-Based Learning", "API Design"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm rounded-full bg-badge-bg text-badge-text font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
