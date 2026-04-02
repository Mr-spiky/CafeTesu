"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ChevronDown, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Link from "next/link";

// Define the menu structure based on user's exact requirements
const menuCategories = [
  {
    id: "food",
    title: "Food Menu",
    folder: "Food",
    pageCount: 11,
    description: "Explore our European-inspired and global culinary creations."
  },
  {
    id: "beverages",
    title: "Beverages",
    folder: "Beverages",
    pageCount: 12,
    description: "From artisanal coffee to refreshing coolers and signature teas."
  },
  {
    id: "bar",
    title: "Bar Menu",
    folder: "Bar_Menu",
    pageCount: 4,
    description: "Curated spirits, classic cocktails, and signature mixes."
  }
];

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState(menuCategories[0].id);
  const [selectedImage, setSelectedImage] = useState(null);

  // Get active category data
  const activeCategory = menuCategories.find(c => c.id === activeTab);

  // Generate the page array for the active category
  const activePages = Array.from({ length: activeCategory.pageCount }, (_, i) => ({
    id: i + 1,
    title: `${activeCategory.title} — Page ${i + 1}`,
    src: `/images/Menu/${activeCategory.folder}/page-${i + 1}.jpg`
  }));

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    if (selectedImage !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  const openLightbox = (pageIndex) => {
    setSelectedImage({ ...activePages[pageIndex], index: pageIndex });
  };

  const closeLightbox = () => setSelectedImage(null);

  const nextImage = () => {
    if (selectedImage === null) return;
    const nextIdx = (selectedImage.index + 1) % activePages.length;
    setSelectedImage({ ...activePages[nextIdx], index: nextIdx });
  };

  const prevImage = () => {
    if (selectedImage === null) return;
    const prevIdx = (selectedImage.index - 1 + activePages.length) % activePages.length;
    setSelectedImage({ ...activePages[prevIdx], index: prevIdx });
  };

  return (
    <main className="min-h-screen bg-warm-white selection:bg-terracotta selection:text-white pb-32">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-32 pb-24 px-6 bg-espresso text-center overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-terracotta blur-[100px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-gold blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gold-light hover:text-white text-sm mb-8 transition-colors duration-300 tracking-wider uppercase font-medium"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
          
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-cream font-medium mb-6 leading-tight">
            Curated <span className="italic text-terracotta-light">Flavours</span>
          </h1>
          
          <p className="text-cream/70 text-base md:text-lg leading-relaxed font-inter font-light">
            Flip through our meticulously crafted menu. Explore our Food, Beverages, and Bar selections.
          </p>
        </motion.div>
      </section>

      {/* Interactive Tabs */}
      <section className="sticky top-20 z-40 bg-warm-white/90 backdrop-blur-xl border-b border-warm-gray-light/20 py-4 px-6 shadow-sm">
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 lg:gap-8">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveTab(category.id);
                window.scrollTo({ top: document.getElementById("gallery-grid").offsetTop - 140, behavior: "smooth" });
              }}
              className={`relative px-6 py-3 text-sm md:text-base tracking-widest uppercase font-semibold transition-all duration-300 ${
                activeTab === category.id ? "text-terracotta" : "text-espresso/50 hover:text-espresso"
              }`}
            >
              {category.title}
              {activeTab === category.id && (
                <motion.div
                  layoutId="active-tab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-terracotta"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Category Description */}
      <div className="text-center py-12 px-6" id="gallery-grid">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-warm-gray font-playfair text-xl md:text-2xl max-w-2xl mx-auto italic"
          >
            {activeCategory.description}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Editorial Menu Gallery */}
      <section className="px-6 max-w-[1400px] mx-auto min-h-[60vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10"
          >
            {activePages.map((page, index) => (
              <motion.div
                key={`${activeTab}-${page.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group cursor-pointer flex flex-col items-center"
                onClick={() => openLightbox(index)}
              >
                {/* Image Frame */}
                <div className="relative w-full aspect-[3/4] bg-cream-dark/30 rounded-lg overflow-hidden border border-warm-gray-light/20 shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:shadow-espresso/10 group-hover:-translate-y-2 flex items-center justify-center">
                  <img
                    src={page.src}
                    alt={page.title}
                    className="w-full h-full object-cover shadow-inner transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    onError={(e) => {
                      if (e.currentTarget.src.endsWith('.jpg')) {
                        e.currentTarget.src = e.currentTarget.src.replace('.jpg', '.png');
                      } else {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextSibling.style.display = 'flex';
                      }
                    }}
                  />
                  
                  {/* Fallback when image fails to load */}
                  <div style={{ display: 'none' }} className="w-full h-full flex-col items-center justify-center p-6 text-center bg-cream/50 relative z-0">
                    <span className="text-terracotta/80 text-[10px] tracking-[0.3em] font-bold uppercase mb-3">Upload Needed</span>
                    <p className="text-espresso/60 font-playfair text-lg leading-snug">
                       Waiting for<br/><span className="italic">{page.title}</span>
                    </p>
                    <div className="mt-4 px-3 py-1.5 bg-white/50 border border-warm-gray-light/30 rounded text-[10px] font-mono text-warm-gray truncate max-w-full">
                      /images/Menu/{activeCategory.folder}/page-{page.id}.{`{img}`}
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px] z-10">
                    <div className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center border border-white/50 backdrop-blur-md transform scale-75 group-hover:scale-100 transition-transform duration-500">
                      <ZoomIn size={24} strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* Title below image */}
                <div className="mt-5 text-center px-2">
                  <h3 className="font-playfair text-lg text-espresso group-hover:text-terracotta transition-colors duration-300">
                    {page.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Lightbox / Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-espresso/95 backdrop-blur-xl p-4 md:p-8"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors duration-300 z-[110]"
            >
              <X size={24} />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white bg-white/5 hover:bg-white/20 p-4 rounded-full backdrop-blur-sm transition-all duration-300 z-[110]"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white bg-white/5 hover:bg-white/20 p-4 rounded-full backdrop-blur-sm transition-all duration-300 z-[110]"
            >
              <ChevronRight size={32} />
            </button>

            {/* Main Image Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full h-[85vh] flex flex-col items-center justify-center"
            >
              <div className="absolute top-0 left-0 right-0 -mt-10 text-center z-[105]">
                <span className="text-gold text-xs tracking-[0.3em] uppercase mb-1 block drop-shadow-md">
                  {selectedImage.index + 1} OF {activeCategory.pageCount}
                </span>
                <h3 className="text-white font-playfair text-xl md:text-2xl drop-shadow-md">
                  {selectedImage.title}
                </h3>
              </div>
              
              <div className="relative w-full h-full bg-cream-dark/5 rounded-xl border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  onError={(e) => {
                    if (e.currentTarget.src.endsWith('.jpg')) {
                      e.currentTarget.src = e.currentTarget.src.replace('.jpg', '.png');
                    } else {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextSibling.style.display = 'flex';
                    }
                  }}
                />
                
                {/* Error Fallback */}
                <div style={{ display: 'none' }} className="absolute inset-0 flex flex-col items-center justify-center bg-espresso p-8 text-center">
                  <div className="w-24 h-24 border-4 border-gold/30 rounded-full flex items-center justify-center mb-6">
                    <span className="text-gold/50 font-playfair text-3xl italic">!</span>
                  </div>
                  <h3 className="text-cream text-2xl font-playfair mb-2">Image Not Found</h3>
                  <p className="text-warm-gray text-sm mb-8 max-w-sm">
                    Looks like this menu page hasn't been uploaded yet or the file name is incorrect.
                  </p>
                  
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6 max-w-md text-left">
                    <p className="text-white/80 text-sm mb-4 font-semibold">How to fix this:</p>
                    <ol className="text-white/60 text-sm space-y-3 font-light list-decimal list-inside">
                      <li>Go to <span className="text-gold/80 font-mono text-xs">public/images/Menu/{activeCategory.folder}/</span></li>
                      <li>Upload your image into this folder.</li>
                      <li>Name it exactly: <span className="text-gold/80 font-mono text-xs bg-black/20 px-2 py-1 rounded">page-{selectedImage.id}.jpg</span> or .png</li>
                    </ol>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
