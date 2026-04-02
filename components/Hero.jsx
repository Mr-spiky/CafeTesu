"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: "url('/images/hero.jpg')",
          }}
        />
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Decorative line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1px] bg-gold mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-gold-light text-sm md:text-base tracking-[0.4em] uppercase mb-4 font-inter font-light"
        >
          Est. 2017 · New Delhi
        </motion.p>

        {/* Main Heading Text Reveal */}
        <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-medium leading-tight max-w-4xl flex flex-col items-center">
          <span className="overflow-hidden block pb-2">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.25, 1, 0.5, 1] }}
              className="block"
            >
              Where Every Sip
            </motion.span>
          </span>
          <span className="overflow-hidden block pb-2">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="block italic text-gold-light"
            >
              Tells a Story
            </motion.span>
          </span>
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-6 text-white/70 text-base md:text-lg max-w-xl font-inter font-light leading-relaxed"
        >
          European-inspired café in the heart of New Delhi.
          <br className="hidden sm:block" />
          Artisanal coffee, global cuisine & a cozy escape.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#menu"
            className="group relative overflow-hidden px-8 py-3.5 bg-terracotta text-white rounded-full text-sm font-medium tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-terracotta/20 hover:-translate-y-0.5"
          >
            <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></span>
            <span className="relative z-10 group-hover:text-terracotta transition-colors duration-300">View Menu</span>
          </a>
          <a
            href="tel:+919873704704"
            className="group relative overflow-hidden px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:border-gold"
          >
            <span className="absolute inset-0 bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></span>
            <span className="relative z-10 group-hover:text-espresso transition-colors duration-300">Book a Table</span>
          </a>
        </motion.div>

        {/* Decorative line bottom */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="h-[1px] bg-gold/50 mt-10"
        />
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors duration-300"
      >
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}
