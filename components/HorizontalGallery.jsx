"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// All gallery images with captions
const items = [
  { src: "/images/gallery/coffee.jpg", caption: "Artisanal Coffee", tag: "Coffee" },
  { src: "/images/hero.jpg", caption: "Our Space", tag: "Interior" },
  { src: "/images/gallery/desserts.jpg", caption: "Pastry Collection", tag: "Desserts" },
  { src: "/images/gallery/dining.jpg", caption: "Brunch & Beyond", tag: "Dining" },
  { src: "/images/gallery/sushi.jpg", caption: "Asian Fusion", tag: "Cuisine" },
  { src: "/images/gallery/evening.jpg", caption: "Evening Ambiance", tag: "Atmosphere" },
  { src: "/images/gallery/breakfast.jpg", caption: "The Full Breakfast", tag: "Breakfast" },
  { src: "/images/gallery/bar.jpg", caption: "Craft Cocktails", tag: "Bar" },
  { src: "/images/gallery/terrace.jpg", caption: "The Terrace", tag: "Outdoor" },
  { src: "/images/gallery/cozy-corner.jpg", caption: "Cozy Corner", tag: "Interior" },
];

const Card = ({ item, index }) => (
  <motion.div
    key={index}
    whileHover={{ scale: 1.02 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="group relative flex-shrink-0 w-[300px] md:w-[380px] h-[440px] md:h-[520px] overflow-hidden rounded-2xl cursor-pointer shadow-md"
  >
    <img
      src={item.src}
      alt={item.caption}
      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
    />
    {/* Gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    {/* Tag */}
    <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-xs tracking-widest uppercase font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-2 group-hover:translate-y-0">
      {item.tag}
    </div>
    {/* Caption */}
    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
      <p className="font-playfair text-white text-xl">{item.caption}</p>
    </div>
  </motion.div>
);

export default function HorizontalGallery() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax: moves the track horizontally as user scrolls vertically
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-42%"]);

  return (
    <section ref={containerRef} className="relative overflow-hidden py-32 bg-cream-dark/20">
      {/* Heading */}
      <div className="px-6 max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-terracotta font-inter tracking-[0.3em] uppercase text-xs font-semibold mb-4 block"
            >
              Life at Tesu
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-playfair text-4xl md:text-5xl lg:text-6xl text-espresso"
            >
              Every Visit, <span className="italic text-terracotta">A Memory</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-warm-gray max-w-xs text-sm leading-relaxed font-inter text-right hidden md:block"
          >
            Scroll the gallery to explore our space, our food, and the moments that make Cafe Tesu unforgettable.
          </motion.p>
        </div>
      </div>

      {/* Horizontal scrolling track */}
      <div className="overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex gap-6 pl-6 md:pl-20 w-max"
        >
          {items.map((item, i) => (
            <Card key={i} item={item} index={i} />
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-3 mt-12 text-warm-gray/50 text-xs tracking-[0.3em] uppercase"
      >
        <div className="w-8 h-[1px] bg-warm-gray/30" />
        <span>Scroll to explore</span>
        <div className="w-8 h-[1px] bg-warm-gray/30" />
      </motion.div>
    </section>
  );
}
