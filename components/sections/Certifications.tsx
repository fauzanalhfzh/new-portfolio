"use client";

import { motion } from "framer-motion";
import { Award, Medal } from "lucide-react";
import { certifications, awards } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-section-alt">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            id="certifications"
            title="Sertifikasi & Penghargaan"
            subtitle="Pengakuan profesional dan pencapaian akademik"
          />
        </ScrollReveal>

        {/* Certifications */}
        <ScrollReveal delay={0.1}>
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Award size={22} className="text-primary" />
              <h3 className="font-heading text-xl font-bold text-foreground">Sertifikasi</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  whileHover={{ y: -3 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-card-bg border border-card-border hover:border-primary/20 transition-all duration-300"
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{cert.icon}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{cert.title}</h4>
                    <p className="text-xs text-foreground-muted mt-0.5">{cert.year}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Awards */}
        <ScrollReveal delay={0.2}>
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Medal size={22} className="text-accent" />
              <h3 className="font-heading text-xl font-bold text-foreground">Penghargaan</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {awards.map((award) => (
                <motion.div
                  key={award.title}
                  whileHover={{ y: -3 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-card-bg border border-card-border hover:border-accent/20 transition-all duration-300"
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{award.icon}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{award.title}</h4>
                    {award.year && (
                      <p className="text-xs text-foreground-muted mt-0.5">{award.year}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
