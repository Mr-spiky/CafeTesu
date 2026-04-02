"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Utensils, Laptop, Wine } from "lucide-react";

const experiences = [
  {
    icon: Coffee,
    title: "Artisanal Coffee",
    description:
      "Sourced from India's finest estates, our beans are freshly roasted and carefully brewed — from smooth flat whites to hand-poured single origins.",
    accent: "terracotta",
  },
  {
    icon: Utensils,
    title: "European Recipes",
    description:
      "Mediterranean warmth meets Japanese precision. Our chefs craft dishes that honour tradition while embracing modern culinary art.",
    accent: "olive",
  },
  {
    icon: Laptop,
    title: "Co-Working Space",
    description:
      "50+ covers in a calm, creative space. Bring your laptop, grab a coffee, and let the ambient hum of the café fuel your best ideas.",
    accent: "gold",
  },
  {
    icon: Wine,
    title: "Tesu Velada",
    description:
      "As the sun sets, the café transforms. From 8 PM, enjoy our signature evening of Spanish-inspired tapas, handcrafted cocktails, and warm ambiance.",
    accent: "espresso",
  },
];

const accentColors = {
  terracotta: {
    bg: "bg-terracotta/10",
    text: "text-terracotta",
    border: "border-terracotta/20",
  },
  olive: {
    bg: "bg-olive/10",
    text: "text-olive",
    border: "border-olive/20",
  },
  gold: {
    bg: "bg-gold/10",
    text: "text-gold",
    border: "border-gold/20",
  },
  espresso: {
    bg: "bg-espresso/10",
    text: "text-espresso",
    border: "border-espresso/20",
  },
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="section-padding bg-warm-white relative overflow-hidden"
      ref={ref}
    >
      {/* Decorative background circles */}
      <div className="absolute top-20 -right-20 w-64 h-64 rounded-full bg-terracotta/5 blur-3xl" />
      <div className="absolute bottom-20 -left-20 w-64 h-64 rounded-full bg-olive/5 blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1.5px] bg-terracotta" />
            <span className="text-terracotta text-sm font-medium tracking-[0.2em] uppercase">
              The Experience
            </span>
            <div className="w-8 h-[1.5px] bg-terracotta" />
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-espresso mb-4">
            More Than Just <span className="italic text-terracotta">a Café</span>
          </h2>
          <p className="text-warm-gray max-w-lg mx-auto text-sm leading-relaxed">
            Cafe Tesu is a space where food, art, coffee, and community come together
            to create something truly special.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, i) => {
            const colors = accentColors[exp.accent];
            const Icon = exp.icon;

            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`group bg-white rounded-2xl p-7 border ${colors.border} hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-default`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={24} className={colors.text} />
                </div>

                {/* Title */}
                <h3 className="font-playfair text-xl font-semibold text-espresso mb-3">
                  {exp.title}
                </h3>

                {/* Description */}
                <p className="text-warm-gray text-sm leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <blockquote className="font-playfair text-xl md:text-2xl text-espresso/60 italic max-w-2xl mx-auto">
            &ldquo;A collaborative space for food, art, coffee &amp; community&rdquo;
          </blockquote>
          <p className="mt-3 text-sm text-warm-gray tracking-wider">
            — Dhruv Goyle, Founder
          </p>
        </motion.div>
      </div>
    </section>
  );
}
