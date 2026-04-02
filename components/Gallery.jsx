"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import InstagramIcon from "@/components/InstagramIcon";

const galleryImages = [
  { src: "/images/gallery/coffee.jpg", alt: "Artisanal latte art", span: "col-span-2 row-span-2", label: "Artisanal Coffee" },
  { src: "/images/gallery/evening.jpg", alt: "Evening ambiance", span: "col-span-1 row-span-2", label: "Evening Atmosphere" },
  { src: "/images/gallery/desserts.jpg", alt: "Pastry collection", span: "col-span-1 row-span-1", label: "Pastry Collection" },
  { src: "/images/gallery/sushi.jpg", alt: "Asian fusion platter", span: "col-span-1 row-span-1", label: "Asian Fusion" },
  { src: "/images/gallery/breakfast.jpg", alt: "Full breakfast platter", span: "col-span-1 row-span-2", label: "The Full Breakfast" },
  { src: "/images/gallery/terrace.jpg", alt: "Cafe terrace outdoor", span: "col-span-1 row-span-1", label: "The Terrace" },
  { src: "/images/gallery/bar.jpg", alt: "Cocktail bar", span: "col-span-2 row-span-1", label: "Craft Cocktails" },
  { src: "/images/gallery/dining.jpg", alt: "Dining experience", span: "col-span-2 row-span-2", label: "Brunch & Beyond" },
  { src: "/images/gallery/cozy-corner.jpg", alt: "Cozy cafe corner", span: "col-span-1 row-span-1", label: "Cozy Corner" },
  { src: "/images/about.jpg", alt: "Interior warmth", span: "col-span-1 row-span-1", label: "Our Interiors" },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="gallery" className="py-24 px-4 md:px-6 bg-warm-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="text-terracotta font-inter tracking-[0.3em] uppercase text-xs font-semibold mb-4 block">
            Instagram · @cafetesu
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl text-espresso mb-4">
            A Glimpse <span className="italic text-terracotta">Inside</span>
          </h2>
          <p className="text-warm-gray max-w-lg mx-auto text-sm leading-relaxed font-inter">
            Every detail at Café Tesu is crafted to delight. Step inside through our lens.
          </p>
        </motion.div>

        {/* Masonry Grid — 4 columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 auto-rows-[140px] md:auto-rows-[180px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
              />
              {/* Gradient + Label overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-4">
                <p className="text-white font-playfair text-sm md:text-base translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                  {img.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/cafetesu/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-espresso text-cream rounded-full text-sm font-medium tracking-wide hover:bg-terracotta transition-colors duration-300 shadow-md hover:shadow-terracotta/20 hover:shadow-lg"
          >
            <InstagramIcon size={16} className="group-hover:rotate-12 transition-transform duration-300" />
            Follow @cafetesu on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
