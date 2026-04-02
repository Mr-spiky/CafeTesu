"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Aanya Sharma",
    role: "Local Guide",
    text: "Cafe Tesu is an absolute gem! The interiors are so warm and inviting. Their Truffle Sweet Potato Fries are to die for. It feels like a little piece of Europe right here in Delhi.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Coffee Enthusiast",
    text: "The artisanal coffee here is unmatched. I loved their Vietnamese Iced Coffee. The ambiance is perfect for remote work or a quiet evening date. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Meera Kapoor",
    role: "Food Blogger",
    text: "Every dish is crafted with so much detail and love. The aesthetic, the lighting, the soft music—everything comes together to create a perfectly curated dining experience.",
    rating: 5,
  },
  {
    id: 4,
    name: "Siddharth Jain",
    role: "Regular Guest",
    text: "I’ve been coming to Tesu for over a year now. The consistency in taste and the exceptionally polite staff keep me coming back. The French Toast is heavenly.",
    rating: 5,
  }
];

// Individual Card Component
const ReviewCard = ({ review, i, targetScale, range, progress }) => {
  const container = useRef(null);
  
  // Calculate dynamic scale and opacity based on scroll progress
  const scale = useTransform(progress, range, [1, targetScale]);
  const opacity = useTransform(progress, range, [1, 0.5]);

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, opacity, top: `calc(-10vh + ${i * 30}px)` }}
        className="relative flex flex-col items-center justify-center w-full max-w-[800px] bg-white/60 backdrop-blur-2xl border border-warm-gray-light/30 rounded-3xl p-10 md:p-16 shadow-[0_20px_50px_rgba(60,42,33,0.05)] transform-origin-top mx-6"
      >
        {/* Quote Icon */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-terracotta rounded-full flex items-center justify-center text-white shadow-lg z-10">
          <Quote size={20} className="fill-current" />
        </div>

        {/* Stars */}
        <div className="flex gap-1 mb-6 mt-4">
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} size={18} className="fill-gold text-gold" />
          ))}
        </div>

        {/* Review Text */}
        <p className="font-playfair text-2xl md:text-3xl lg:text-4xl text-espresso text-center leading-relaxed italic mb-10 w-full">
          "{review.text}"
        </p>

        {/* User Info */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-inter font-bold tracking-widest uppercase text-terracotta text-sm md:text-base">
            {review.name}
          </span>
          <span className="font-inter text-xs md:text-sm text-warm-gray/70 tracking-wider">
            {review.role}
          </span>
        </div>
        
        {/* Subtle Decorative Lines */}
        <div className="absolute top-10 left-10 w-16 h-[1px] bg-gold/30 hidden md:block"></div>
        <div className="absolute bottom-10 right-10 w-16 h-[1px] bg-gold/30 hidden md:block"></div>
      </motion.div>
    </div>
  );
};

export default function Reviews() {
  const container = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={container} className="relative bg-warm-white">
      {/* Header stuck at the top while scrolling */}
      <div className="sticky top-20 w-full flex flex-col items-center justify-center pt-24 pb-12 z-0 pointer-events-none">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-terracotta font-inter tracking-[0.3em] uppercase text-xs font-semibold mb-4"
        >
          Love Notes
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-4xl md:text-5xl lg:text-6xl text-espresso text-center max-w-2xl px-6"
        >
          Words From Our Guests
        </motion.h2>
      </div>

      {/* The sticky stacking cards container */}
      <div className="relative mt-[-20vh]">
        {reviews.map((review, i) => {
          const targetScale = 1 - ((reviews.length - i) * 0.05); // Scale down older cards
          const range = [i * (1 / reviews.length), 1]; // Card active scroll range
          return (
            <ReviewCard 
              key={review.id} 
              i={i} 
              review={review} 
              progress={scrollYProgress} 
              range={range} 
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}
