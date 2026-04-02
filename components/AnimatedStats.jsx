"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useRef, useEffect } from "react";

const stats = [
  { value: 2017, label: "Founded", suffix: "" },
  { value: 500, label: "Happy Guests Daily", suffix: "+" },
  { value: 27, label: "Menu Specials", suffix: "" },
  { value: 4.8, label: "Google Rating", suffix: "★" },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const isInView = useInView(ref, { once: true });
  const isDecimal = value % 1 !== 0;

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, { duration: 2, ease: "easeOut" });
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = isDecimal ? latest.toFixed(1) + suffix : Math.floor(latest) + suffix;
      }
    });
  }, [spring, suffix, isDecimal]);

  return (
    <span ref={ref} className="font-playfair text-5xl md:text-6xl lg:text-7xl font-medium text-espresso">
      0{suffix}
    </span>
  );
}

export default function AnimatedStats() {
  return (
    <section className="py-28 px-6 bg-warm-white border-t border-b border-warm-gray-light/20 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Number */}
              <Counter value={stat.value} suffix={stat.suffix} />

              {/* Decorative line */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 40 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.4 }}
                className="h-[2px] bg-terracotta my-4"
              />

              {/* Label */}
              <p className="font-inter text-sm text-warm-gray tracking-widest uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
