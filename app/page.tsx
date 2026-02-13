"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import FerrariScrollCanvas from "@/components/FerrariScrollCanvas";
import FerrariExperience from "@/components/FerrariExperience";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen text-white">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Background Canvas */}
          <div className="absolute inset-0 z-0">
            <FerrariScrollCanvas scrollYProgress={scrollYProgress} totalFrames={181} />
          </div>

          {/* HUD Overlay */}
          <FerrariExperience scrollYProgress={scrollYProgress} />

          {/* Overlay Gradient for integration */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-pagani-black/80 via-transparent to-pagani-black/20 z-0" />
        </div>
      </section>

      {/* REST OF SITE */}
      <div className="relative z-20 bg-pagani-black pb-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 py-20">
          <div className="space-y-4">
            <h3 className="text-3xl font-orbitron text-pagani-gold">Engineering</h3>
            <p className="text-gray-400 leading-relaxed font-rajdhani">
              LaFerrari is the first car in Ferrari history to be powered by the HY-KERS system.
              The ICE represents the pinnacle of engine research and development...
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-orbitron text-pagani-gold">Aerodynamics</h3>
            <p className="text-gray-400 leading-relaxed font-rajdhani">
              Aerodynamics play an essential role in the LaFerrari’s exceptional performance.
              The engineers’ goal was to deliver the highest degree of aerodynamic efficiency ever achieved...
            </p>
          </div>
        </div>

        <footer className="border-t border-white/10 pt-10 text-center text-gray-500 font-rajdhani text-sm uppercase tracking-widest">
          &copy; 2026 Ferrari S.p.A. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
