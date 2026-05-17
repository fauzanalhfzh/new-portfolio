"use client";

import { Briefcase, GraduationCap, Users } from "lucide-react";
import { experiences } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap = {
  work: Briefcase,
  education: GraduationCap,
  organization: Users,
};

const colorMap = {
  work: "bg-primary text-white",
  education: "bg-accent text-white",
  organization: "bg-purple-500 text-white",
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            id="experience"
            title="Pengalaman"
            subtitle="Perjalanan karir dan pendidikan saya"
          />
        </ScrollReveal>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-timeline-line md:-translate-x-px" />

          {experiences.map((exp, i) => {
            const Icon = iconMap[exp.type];
            const isEven = i % 2 === 0;

            return (
              <ScrollReveal
                key={exp.title}
                delay={i * 0.1}
                direction={isEven ? "left" : "right"}
              >
                <div className={`relative flex items-start gap-6 mb-10 md:mb-12 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}>
                  {/* Content */}
                  <div className={`flex-1 ml-14 md:ml-0 ${isEven ? "md:text-right md:pr-10" : "md:pl-10"}`}>
                    <div className="p-5 rounded-xl bg-card-bg border border-card-border hover:border-primary/20 transition-all duration-300">
                      <span className="text-xs font-semibold text-primary">{exp.period}</span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-foreground">
                        {exp.title}
                      </h3>
                      <p className="text-sm font-medium text-accent">{exp.company}</p>
                      <p className="mt-2 text-sm text-foreground-muted leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  {/* Icon (center on desktop) */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${colorMap[exp.type]}`}>
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Empty space for the other side */}
                  <div className="hidden md:block flex-1" />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
