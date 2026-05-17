"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { siteConfig } from "@/lib/data";

const roles = [
  "Advanced IT Teacher",
  "Backend Software Engineer",
  "Full-Stack Developer",
  "Tech Educator",
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const speed = isDeleting ? 30 : 60;

    if (!isDeleting && displayText === role) {
      const timer = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timer);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? role.substring(0, displayText.length - 1)
          : role.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 hero-grid" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-card-border bg-card-bg text-sm text-foreground-muted"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Tersedia untuk kolaborasi
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
        >
          Halo, saya{" "}
          <span className="gradient-text">{siteConfig.name.split(" ").pop()}</span>
        </motion.h1>

        {/* Typing Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-4 md:mt-6 text-xl md:text-2xl lg:text-3xl text-foreground-muted font-heading"
        >
          <span>{displayText}</span>
          <span
            className="inline-block w-0.5 h-7 md:h-8 ml-1 bg-primary align-middle"
            style={{ animation: "typing-cursor 1s infinite" }}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 text-base md:text-lg text-foreground-muted max-w-2xl mx-auto leading-relaxed"
        >
          5+ tahun pengalaman di pengembangan web & mobile. 13+ proyek nyata.
          Menggabungkan keahlian teknis dengan passion mengajar.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="/cv.pdf"
            download
            className="group flex items-center gap-2.5 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
          >
            <Download size={18} className="group-hover:animate-bounce" />
            Download CV
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center gap-2.5 px-6 py-3 border-2 border-card-border text-foreground font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
          >
            <Mail size={18} />
            Hubungi Saya
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto"
        >
          {[
            { number: "5+", label: "Tahun\nPengalaman" },
            { number: "13+", label: "Proyek\nSelesai" },
            { number: "20+", label: "Tech\nStack" },
          ].map(({ number, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-heading gradient-text">
                {number}
              </div>
              <div className="mt-1 text-xs md:text-sm text-foreground-muted whitespace-pre-line">
                {label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={20} className="text-foreground-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
