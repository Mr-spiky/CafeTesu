import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import AnimatedStats from "@/components/AnimatedStats";
import MenuHighlights from "@/components/MenuHighlights";
import Experience from "@/components/Experience";
import HorizontalGallery from "@/components/HorizontalGallery";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-warm-white selection:bg-terracotta selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <AnimatedStats />
      <MenuHighlights />
      <Experience />
      <HorizontalGallery />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
