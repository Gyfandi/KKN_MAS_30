"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SmoothScroll from "@/components/smooth-scroll";
import Navbar from "@/components/navbar";
import Hero from "@/sections/hero";
import Team from "@/sections/team";
import Programs from "@/sections/programs";
import LocationMap from "@/sections/location-map";
import Contact from "@/sections/contact";
import { site } from "@/data/site";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Premium Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-dark"
          >
            {/* Glow background effect */}
            <div className="absolute w-72 h-72 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute w-48 h-48 bg-green/8 rounded-full blur-[80px] pointer-events-none translate-y-16" />

            {/* Logo */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-28 h-28 sm:w-36 sm:h-36 mb-8 drop-shadow-[0_0_30px_rgba(215,156,22,0.25)]"
            >
              <Image
                src={site.logo}
                alt={`Logo ${site.title}`}
                fill
                priority
                className="object-contain"
              />
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-heading font-bold text-xl sm:text-2xl text-white tracking-tight mb-2"
            >
              {site.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-xs text-cream/60 tracking-[0.2em] uppercase font-semibold mb-10"
            >
              {site.slogan}
            </motion.p>

            {/* Progress bar */}
            <div className="w-48 h-[3px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3 }}
                className="h-full bg-gradient-to-r from-gold via-green to-gold rounded-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <SmoothScroll>
        <Navbar />
        <main className="flex-1 flex flex-col">
          <Hero />
          <Team />
          <Programs />
          <LocationMap />
          <Contact />
        </main>
      </SmoothScroll>
    </>
  );
}
