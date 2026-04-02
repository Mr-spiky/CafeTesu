"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

// One card per menu category — showcasing each section
const featuredMenuPages = [
  { id: 1, title: "Food Menu", src: "/images/Menu/Food/page-1.jpg", rotation: -6, z: 10 },
  { id: 2, title: "Beverages", src: "/images/Menu/Beverages/page-1.png", rotation: 3, z: 20 },
  { id: 3, title: "Bar Menu", src: "/images/Menu/Bar_Menu/page-1.jpg", rotation: -2, z: 10 },
];

export default function MenuHighlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="section-padding bg-cream overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1 lg:pr-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1.5px] bg-terracotta" />
              <span className="text-terracotta text-sm font-medium tracking-[0.2em] uppercase">
                Our Menu
              </span>
            </div>
            
            <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-espresso mb-6 leading-tight">
              A Taste of <span className="italic text-terracotta">Europe</span>
            </h2>
            
            <p className="text-warm-gray text-base md:text-lg leading-relaxed mb-8">
              Explore our meticulously crafted menu featuring everything from hearty breakfasts and artisanal coffee to signature Japanese bowls and Mediterranean plates. Every page is a new culinary adventure.
            </p>

            <Link
              href="/menu"
              className="inline-flex items-center gap-3 px-8 py-4 bg-espresso text-cream rounded-full text-sm font-medium tracking-wide transition-all duration-300 hover:bg-terracotta hover:shadow-xl hover:shadow-terracotta/20 hover:-translate-y-1 group"
            >
              Browse Full Menu
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </motion.div>

          {/* Scattered Menu Pages Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2 relative h-[450px] md:h-[600px] w-full flex items-center justify-center lg:justify-end"
          >
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-warm-gray-light/10 rounded-full blur-3xl -z-10" />

            <div className="relative w-full max-w-md h-full">
              {featuredMenuPages.map((page, i) => (
                <motion.div
                  key={page.id}
                  initial={{ opacity: 0, y: 50, rotate: 0 }}
                  animate={isInView ? { opacity: 1, y: 0, rotate: page.rotation } : {}}
                  transition={{ duration: 0.8, delay: 0.4 + (i * 0.15), type: "spring", stiffness: 100 }}
                  whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
                  style={{ zIndex: page.z }}
                  className={`absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-[65%] sm:w-[55%] aspect-[3/4] bg-cream-dark rounded-md shadow-2xl border border-white/40 overflow-hidden cursor-pointer group origin-bottom-left transition-all duration-300
                    ${i === 0 ? '-ml-16 mt-4 opacity-90 hover:opacity-100' : ''}
                    ${i === 1 ? 'mt-[-20px] shadow-[0_30px_60px_rgba(0,0,0,0.15)]' : ''}
                    ${i === 2 ? 'ml-16 mt-8 opacity-80 hover:opacity-100' : ''}
                  `}
                >
                  <img
                    src={page.src}
                    alt={`Menu preview ${page.title}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const src = e.currentTarget.src;
                      if (src.endsWith('.jpg')) {
                        e.currentTarget.src = src.replace('.jpg', '.png');
                      } else if (src.endsWith('.png')) {
                        e.currentTarget.src = src.replace('.png', '.jpg');
                      } else {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextSibling.style.display = 'flex';
                      }
                    }}
                  />
                  {/* Fallback when image fails to load */}
                  <div style={{ display: 'none' }} className="w-full h-full flex-col items-center justify-center bg-cream-dark/50 p-4 text-center">
                    <span className="text-xs text-terracotta uppercase tracking-[0.2em] mb-2 font-semibold">{page.title}</span>
                    <span className="font-playfair text-lg text-espresso/50 leading-tight">Menu Preview</span>
                  </div>
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <span className="text-white font-playfair tracking-wide">{page.title}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Floating badge */}
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 1, type: "spring" }}
              className="absolute bottom-10 -left-4 md:left-10 w-24 h-24 bg-terracotta rounded-full flex flex-col items-center justify-center text-cream shadow-xl z-50 border-4 border-cream rotate-12"
            >
              <span className="font-playfair font-bold text-2xl">27</span>
              <span className="text-[10px] uppercase tracking-wider font-semibold">Pages</span>
            </motion.div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
