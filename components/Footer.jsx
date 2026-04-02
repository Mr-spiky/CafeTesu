"use client";

import { Phone, MapPin, ArrowUp } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-espresso text-cream/80">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <h3 className="font-playfair text-2xl font-semibold text-cream tracking-[0.15em]">
                CAFE·TESU
              </h3>
              <p className="text-[10px] tracking-[0.35em] uppercase text-cream/40 mt-0.5">
                Coffee & Eatery
              </p>
            </div>
            <p className="text-sm leading-relaxed text-cream/50 max-w-xs">
              A European-inspired café experience in the heart of New Delhi.
              Crafting memories since 2017.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.instagram.com/cafetesu/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-terracotta transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="tel:+919873704704"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-terracotta transition-colors duration-300"
                aria-label="Call"
              >
                <Phone size={16} />
              </a>
              <a
                href="https://maps.google.com/?q=Cafe+Tesu+4+Sri+Aurobindo+Marg+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-terracotta transition-colors duration-300"
                aria-label="Location"
              >
                <MapPin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-cream mb-5">
              Quick Links
            </h4>
            <nav className="space-y-3">
              {[
                { name: "Home", href: "#home" },
                { name: "About Us", href: "#about" },
                { name: "Our Menu", href: "#menu" },
                { name: "Full Menu", href: "/menu" },
                { name: "Gallery", href: "#gallery" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-cream/50 hover:text-terracotta-light transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-cream mb-5">
              Get in Touch
            </h4>
            <div className="space-y-4 text-sm text-cream/50">
              <p>
                4, Sri Aurobindo Marg, near IIT Flyover,
                <br />
                Kalu Sarai, New Delhi – 110016
              </p>
              <p>
                <a
                  href="tel:+919873704704"
                  className="hover:text-terracotta-light transition-colors duration-300"
                >
                  +91 98737 04704
                </a>
              </p>
              <p>Daily: 8:00 AM – 12:00 AM</p>
            </div>

            {/* Book a Table */}
            <a
              href="tel:+919873704704"
              className="inline-block mt-6 px-6 py-2.5 bg-terracotta text-cream rounded-full text-sm font-medium hover:bg-terracotta-light transition-all duration-300"
            >
              Book a Table
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-cream/30">
            © {new Date().getFullYear()} Cafe Tesu. All rights reserved. Part of Essex Farms.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-terracotta transition-all duration-300 hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
