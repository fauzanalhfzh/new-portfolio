"use client";

type Props = {
  title: string;
  subtitle?: string;
  id: string;
};

export default function SectionHeading({ title, subtitle, id }: Props) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <h2
        id={`heading-${id}`}
        className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-foreground-muted text-base md:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-primary to-accent" />
    </div>
  );
}
