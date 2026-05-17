"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-section-alt">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            id="skills"
            title="Tech Stack"
            subtitle="Teknologi yang saya kuasai dan gunakan dalam proyek nyata"
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, catIndex) => (
            <ScrollReveal key={category.title} delay={catIndex * 0.1}>
              <div className="p-6 rounded-xl bg-card-bg border border-card-border hover:border-primary/20 transition-all duration-300">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {category.title}
                  </h3>
                  <span className="ml-auto px-2.5 py-0.5 text-xs font-medium rounded-full bg-badge-bg text-badge-text">
                    {category.skills.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1.5 text-sm font-medium rounded-lg bg-background-secondary border border-card-border text-foreground hover:border-primary/40 hover:text-primary hover:bg-badge-bg cursor-default transition-all duration-200"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
