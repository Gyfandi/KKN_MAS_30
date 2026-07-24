"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Clock, Calendar, ArrowRight, Sparkles, Target, FileSpreadsheet, Layers, BookOpen } from "lucide-react";
import Image from "next/image";
import { programs, ProgramKerja } from "@/data/programs";

export default function Programs() {
  const [activeDetailsId, setActiveDetailsId] = useState<string | null>(null);

  const getStatusBadge = (status: ProgramKerja["status"]) => {
    switch (status) {
      case "Selesai":
        return (
          <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-3.5 h-3.5" /> Selesai
          </span>
        );
      case "Berjalan":
        return (
          <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse">
            <Clock className="w-3.5 h-3.5" /> Berjalan
          </span>
        );
      case "Direncanakan":
        return (
          <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Calendar className="w-3.5 h-3.5" /> Rencana
          </span>
        );
    }
  };

  const programUtama = programs.filter((p) => p.category === "Program Utama");
  const programPendukung = programs.filter((p) => p.category === "Program Pendukung");

  return (
    <section
      id="programs"
      className="py-24 sm:py-32 bg-bg-dark relative overflow-hidden"
    >
      {/* Background Ornaments */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="flex items-center justify-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            Program Kerja Kami
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Inovasi & Pengabdian Desa
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Menghadirkan program kerja komprehensif berdasarkan pilar Ketahanan Pangan, Digitalisasi, Kesehatan, dan Pendidikan.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 1: PROGRAM UTAMA */}
        {/* ========================================================================= */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10 pb-4 border-b border-white/5">
            <Layers className="w-6 h-6 text-gold" />
            <div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                Program Utama
              </h3>
              <span className="text-xs text-gold/80 tracking-wide font-medium">
                Pilar inti dengan fokus ketahanan pangan & digitalisasi publikasi desa
              </span>
            </div>
          </div>

          {/* Program Utama Grid: 3 columns on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programUtama.map((program, idx) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glassmorphism rounded-[28px] overflow-hidden flex flex-col border border-white/5 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-300 group h-full relative"
              >
                {/* Cover Image */}
                <div className="h-64 relative overflow-hidden bg-slate-800">
                  <Image
                    src={program.cover}
                    alt={program.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />
                  <div className="absolute top-6 left-6 z-10 flex gap-2">
                    <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full bg-gold text-slate-950 shadow-md">
                      Program Utama
                    </span>
                  </div>
                  <div className="absolute top-6 right-6 z-10">
                    {getStatusBadge(program.status)}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-heading font-extrabold text-2xl text-white group-hover:text-gold transition-colors duration-300">
                      {program.name}
                    </h4>
                    {program.fullName && (
                      <span className="text-[11px] text-cream/70 font-semibold tracking-wide block mt-1 uppercase">
                        {program.fullName}
                      </span>
                    )}
                    <p className="text-sm text-slate-300 leading-relaxed font-light mt-4 mb-6">
                      {program.description}
                    </p>
                  </div>

                  <div>
                    {/* Collapsible Details Drawer */}
                    <AnimatePresence>
                      {activeDetailsId === program.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mb-6"
                        >
                          <div className="h-px bg-white/10 my-4" />
                          <div className="space-y-5 text-sm">
                            <div className="flex gap-3">
                              <Target className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <h5 className="font-bold text-white text-xs uppercase tracking-wider">Tujuan Program</h5>
                                <ul className="list-disc pl-4 space-y-1 text-slate-300 font-light mt-1.5 text-xs">
                                  {program.objectives.map((obj, i) => (
                                    <li key={i}>{obj}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="flex gap-3">
                              <FileSpreadsheet className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <h5 className="font-bold text-white text-xs uppercase tracking-wider">Output Kegiatan</h5>
                                <ul className="list-disc pl-4 space-y-1 text-slate-300 font-light mt-1.5 text-xs">
                                  {program.outputs.map((out, i) => (
                                    <li key={i}>{out}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Action Button */}
                    <button
                      onClick={() => setActiveDetailsId(activeDetailsId === program.id ? null : program.id)}
                      className="flex items-center gap-2 text-sm font-semibold text-gold hover:text-white transition-colors duration-300 self-start group/btn cursor-pointer py-1.5"
                    >
                      {activeDetailsId === program.id ? "Sembunyikan Informasi" : "Lihat Detail Program"}
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 2: PROGRAM PENDUKUNG */}
        {/* ========================================================================= */}
        <div>
          <div className="flex items-center gap-3 mb-10 pb-4 border-b border-white/5">
            <BookOpen className="w-6 h-6 text-green-400" />
            <div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                Program Pendukung
              </h3>
              <span className="text-xs text-green-400/80 tracking-wide font-medium">
                Pemberdayaan sosial, edukasi kesehatan, bahasa inggris, dan syiar dakwah
              </span>
            </div>
          </div>

          {/* Program Pendukung Grid: 2 columns on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programPendukung.map((program, idx) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white/5 rounded-[24px] overflow-hidden flex flex-col border border-white/5 hover:border-green-400/30 hover:shadow-lg hover:shadow-green-400/5 transition-all duration-300 group h-full relative"
              >
                {/* Cover Image */}
                <div className="h-56 relative overflow-hidden bg-slate-800">
                  <Image
                    src={program.cover}
                    alt={program.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />
                  <div className="absolute top-6 left-6 z-10 flex gap-2">
                    <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full bg-dark-green text-green-400 border border-green-400/30 shadow-md">
                      Program Pendukung
                    </span>
                  </div>
                  <div className="absolute top-6 right-6 z-10">
                    {getStatusBadge(program.status)}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-heading font-extrabold text-xl text-white group-hover:text-green-400 transition-colors duration-300">
                      {program.name}
                    </h4>
                    {program.fullName && (
                      <span className="text-[11px] text-cream/70 font-semibold tracking-wide block mt-1 uppercase">
                        {program.fullName}
                      </span>
                    )}
                    <p className="text-sm text-slate-300 leading-relaxed font-light mt-4 mb-6">
                      {program.description}
                    </p>
                  </div>

                  <div>
                    {/* Collapsible Details Drawer */}
                    <AnimatePresence>
                      {activeDetailsId === program.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mb-6"
                        >
                          <div className="h-px bg-white/10 my-4" />
                          <div className="space-y-5 text-sm">
                            <div className="flex gap-3">
                              <Target className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <h5 className="font-bold text-white text-xs uppercase tracking-wider">Tujuan Program</h5>
                                <ul className="list-disc pl-4 space-y-1 text-slate-300 font-light mt-1.5 text-xs">
                                  {program.objectives.map((obj, i) => (
                                    <li key={i}>{obj}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="flex gap-3">
                              <FileSpreadsheet className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <h5 className="font-bold text-white text-xs uppercase tracking-wider">Output Kegiatan</h5>
                                <ul className="list-disc pl-4 space-y-1 text-slate-300 font-light mt-1.5 text-xs">
                                  {program.outputs.map((out, i) => (
                                    <li key={i}>{out}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Action Button */}
                    <button
                      onClick={() => setActiveDetailsId(activeDetailsId === program.id ? null : program.id)}
                      className="flex items-center gap-2 text-sm font-semibold text-green-400 hover:text-white transition-colors duration-300 self-start group/btn cursor-pointer py-1.5"
                    >
                      {activeDetailsId === program.id ? "Sembunyikan Informasi" : "Lihat Detail Program"}
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
