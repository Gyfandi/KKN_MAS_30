"use client";

import { motion } from "framer-motion";
import { ArrowDown, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { location } from "@/data/location";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-dark pt-20 pb-24 md:pb-32"
    >
      {/* Background Image with Premium Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero_background.png"
          alt={`${location.village} Agriculture`}
          fill
          priority
          className="object-cover opacity-35 scale-105 animate-[zoomSlow_20s_infinite_alternate] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/80 via-transparent to-bg-dark/20" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        {/* Official Logo */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-24 h-24 sm:w-28 sm:h-28 mb-6 drop-shadow-[0_0_24px_rgba(215,156,22,0.2)]"
        >
          <Image
            src={site.logo}
            alt={`Logo ${site.title}`}
            fill
            priority
            sizes="(max-width: 640px) 96px, 112px"
            className="object-contain"
          />
        </motion.div>

        {/* Top Badges */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-6"
        >
          <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full glassmorphism text-xs font-semibold text-gold tracking-wide uppercase">
            {site.university}
          </div>
          <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-dark-green/30 border border-green/20 text-xs font-semibold text-green-400 tracking-wide uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-green" />
            KKN MAS {site.groupName.toUpperCase()}
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl leading-tight sm:leading-none tracking-tight text-white max-w-4xl"
        >
          {site.slogan}
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold via-green to-cream">
            {location.village}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed font-light"
        >
          Kolaborasi pengabdian mahasiswa {site.university} dalam menghadirkan inovasi digital dan pemberdayaan masyarakat di {location.district}, {location.regency}.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          <Link
            href="#programs"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold to-yellow-600 hover:from-yellow-600 hover:to-gold text-slate-950 text-base font-bold rounded-full shadow-lg hover:shadow-gold/20 transition-all duration-300 hover:scale-105 active:scale-95 text-center cursor-pointer"
          >
            Lihat Program Kerja
          </Link>
          <Link
            href="#team"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white text-base font-semibold rounded-full border border-white/10 backdrop-blur-md hover:border-gold/30 transition-all duration-300 hover:scale-105 active:scale-95 text-center cursor-pointer"
          >
            Kenali Tim Kami
          </Link>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 cursor-pointer"
      >
        <Link href="#team" className="flex flex-col items-center text-xs text-cream/50 hover:text-gold transition-colors duration-300">
          <span className="uppercase tracking-widest font-semibold text-[10px] mb-1">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="p-1.5 rounded-full border border-cream/20 bg-primary-navy/40"
          >
            <ArrowDown className="w-4 h-4 text-gold" />
          </motion.div>
        </Link>
      </motion.div>

      {/* CSS Animation style inline */}
      <style jsx global>{`
        @keyframes zoomSlow {
          0% { transform: scale(1.02) translate(0, 0); }
          100% { transform: scale(1.08) translate(1%, 1%); }
        }
      `}</style>
    </section>
  );
}
