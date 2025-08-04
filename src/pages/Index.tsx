import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Services from "@/components/Services";
import Team from "@/components/Team";
import EventsTimeline from "@/components/EventsTimeline";
import Contact from "@/components/Contact";
import { Toaster } from "@/components/ui/toaster";

export default function Index() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Smooth scroll behavior
  useEffect(() => {
    if (window.location.hash) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-600 origin-left z-50"
        style={{ scaleX }}
      />

      <main className="relative z-10">
        <Hero />
        <Mission />
        <Services />
        <Team />
        <EventsTimeline />
        <Contact />
      </main>

      <Toaster />
    </div>
  );
}
