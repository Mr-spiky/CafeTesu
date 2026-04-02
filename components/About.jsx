"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-warm-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/images/about.jpg"
                alt="Cafe Tesu cozy interior"
                className="w-full h-[400px] md:h-[550px] object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg">
                <p className="font-playfair text-2xl font-semibold text-espresso">
                  Since 2017
                </p>
                <p className="text-xs text-warm-gray tracking-wider uppercase">
                  New Delhi
                </p>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-terracotta/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1.5px] bg-terracotta" />
              <span className="text-terracotta text-sm font-medium tracking-[0.2em] uppercase">
                Our Story
              </span>
            </div>

            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-espresso leading-tight mb-6">
              A European Escape
              <br />
              <span className="italic text-terracotta">in New Delhi</span>
            </h2>

            <div className="space-y-4 text-warm-gray leading-relaxed text-[15px]">
              <p>
                Born from a passion for bringing European café culture to the
                heart of South Delhi, Cafe Tesu is the brainchild of
                entrepreneur <span className="text-espresso font-medium">Dhruv Goyle</span>. 
                Nestled at the entrance of Essex Farms on Sri Aurobindo Marg, 
                we&apos;ve been crafting memorable dining experiences since 2017.
              </p>
              <p>
                Our menu is a love letter to global flavours — from
                Mediterranean classics and Japanese delicacies to artisanal
                coffee sourced from India&apos;s finest estates. Every dish is prepared
                with care, every cup poured with precision.
              </p>
              <p>
                Whether you&apos;re here for a peaceful morning breakfast, a creative
                co-working session, or our signature{" "}
                <span className="text-espresso font-medium italic">
                  Tesu Velada
                </span>{" "}
                evening of tapas and cocktails — Cafe Tesu is your cozy escape
                from the city buzz.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { number: "4.3", label: "Rating" },
                { number: "5K+", label: "Happy Guests" },
                { number: "50+", label: "Menu Items" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-playfair text-2xl md:text-3xl text-espresso font-semibold">
                    {stat.number}
                  </p>
                  <p className="text-xs text-warm-gray tracking-wider uppercase mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
