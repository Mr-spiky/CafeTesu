"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding bg-warm-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1.5px] bg-terracotta" />
            <span className="text-terracotta text-sm font-medium tracking-[0.2em] uppercase">
              Visit Us
            </span>
            <div className="w-8 h-[1.5px] bg-terracotta" />
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-espresso mb-4">
            Find Your Way <span className="italic text-terracotta">Here</span>
          </h2>
          <p className="text-warm-gray max-w-lg mx-auto text-sm leading-relaxed">
            We&apos;re located at the entrance of Essex Farms, South Delhi.
            Walk in anytime — or call ahead to reserve your favourite spot.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Address */}
            <div className="bg-cream rounded-2xl p-6 border border-cream-dark/50 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-terracotta/10 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-terracotta" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-espresso mb-1">
                    Address
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    4, Sri Aurobindo Marg,
                    <br />
                    near IIT Flyover, Kalu Sarai,
                    <br />
                    New Delhi – 110016
                  </p>
                  <a
                    href="https://maps.google.com/?q=Cafe+Tesu+4+Sri+Aurobindo+Marg+New+Delhi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-terracotta text-sm font-medium hover:underline"
                  >
                    <Navigation size={12} />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-cream rounded-2xl p-6 border border-cream-dark/50 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-olive/10 flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-olive" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-espresso mb-1">
                    Reservations
                  </h3>
                  <a
                    href="tel:+919873704704"
                    className="text-warm-gray text-sm hover:text-espresso transition-colors duration-300"
                  >
                    +91 98737 04704
                  </a>
                  <p className="text-warm-gray/60 text-xs mt-1">
                    Call us to reserve a table
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-cream rounded-2xl p-6 border border-cream-dark/50 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-espresso mb-1">
                    Opening Hours
                  </h3>
                  <div className="text-warm-gray text-sm space-y-1">
                    <p>
                      <span className="text-espresso font-medium">Daily:</span>{" "}
                      8:00 AM – 12:00 AM
                    </p>
                    <p className="text-xs text-warm-gray/60 italic">
                      Tesu Velada (tapas & cocktails) from 8 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href="tel:+919873704704"
              className="block w-full text-center px-8 py-4 bg-espresso text-cream rounded-2xl text-sm font-medium tracking-wide transition-all duration-300 hover:bg-espresso-light hover:shadow-lg hover:-translate-y-0.5"
            >
              📞 Book a Table Now
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3 relative"
          >
            <div className="w-full h-full min-h-[400px] lg:min-h-[500px] rounded-2xl overflow-hidden shadow-lg border border-cream-dark/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.8!2d77.1944!3d28.5444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1df6b5b1b689%3A0x7a4c8a6876e8b20!2sCafe%20Tesu!5e0!3m2!1sen!2sin!4v1711954800000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cafe Tesu Location"
                className="rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
