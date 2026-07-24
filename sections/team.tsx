"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, User, Crown, FileText, Wallet, Calendar, Megaphone, Camera, Wrench } from "lucide-react";
import Image from "next/image";
import { team, TeamMember } from "@/data/team";
import { location } from "@/data/location";

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Group members by their exact positions
  const kordes = team.filter((m) => m.position === "Ketua / Kordes");
  const sekretaris = team.filter((m) => m.position === "Sekretaris");
  const bendahara = team.filter((m) => m.position === "Bendahara");
  const acara = team.filter((m) => m.position === "Acara");
  const humas = team.filter((m) => m.position === "Humas");
  const pdd = team.filter((m) => m.position === "PDD");
  const perkap = team.filter((m) => m.position === "Perkap");

  // Helper component to render a member card
  const MemberCard = ({ member, index }: { member: TeamMember; index: number }) => (
    <motion.div
      key={member.nim}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="glassmorphism rounded-[24px] overflow-hidden p-6 flex flex-col items-center text-center cursor-pointer relative group border border-white/5 hover:border-gold/20 hover:shadow-[0_0_30px_rgba(217,156,22,0.05)] transition-all duration-300 h-full min-h-[370px]"
      onClick={() => setSelectedMember(member)}
    >
      {/* Member Image Wrapper */}
      <div className="w-32 h-32 rounded-full overflow-hidden relative border-2 border-white/10 group-hover:border-gold/50 transition-colors duration-500 mb-6 bg-slate-800 flex items-center justify-center">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="128px"
          className="object-cover group-hover:scale-110 transition-transform duration-500 pointer-events-none"
        />
      </div>

      {/* Member Info */}
      <span className="text-[9px] uppercase tracking-widest text-gold font-extrabold mb-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/15">
        {member.position}
      </span>
      
      <h4 className="font-heading font-bold text-lg text-white group-hover:text-gold transition-colors duration-300 line-clamp-2">
        {member.name}
      </h4>
      
      <p className="text-xs text-cream/75 mt-1.5 font-mono tracking-wider">
        NIM. {member.nim}
      </p>
      
      <p className="text-xs text-slate-300 mt-3 font-semibold line-clamp-1">
        {member.major}
      </p>
      
      <p className="text-[11px] text-slate-400 mt-1 font-light leading-snug">
        {member.university}
      </p>

      {/* Click to expand overlay hint */}
      <div className="absolute inset-x-0 bottom-0 py-3 bg-gradient-to-t from-bg-dark/95 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-1.5 text-xs text-gold font-semibold">
        <User className="w-3.5 h-3.5" /> Detail Profil
      </div>
    </motion.div>
  );

  return (
    <section
      id="team"
      className="py-24 sm:py-32 bg-gradient-to-b from-bg-dark to-primary-navy/20 relative"
    >
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            Energi Kolaboratif
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Kenali Tim Pengabdi Kami
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Mahasiswa dari berbagai universitas Muhammadiyah se-Indonesia, bersinergi mendukung pemberdayaan masyarakat {location.village}.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* HIERARCHY LEVEL 1: KETUA / KORDES */}
        {/* ========================================================================= */}
        <div className="mb-16">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Crown className="w-5 h-5 text-gold" />
            <h3 className="font-heading font-bold text-lg text-gold uppercase tracking-wider">
              Koordinator Desa
            </h3>
          </div>
          <div className="max-w-[280px] sm:max-w-xs mx-auto">
            {kordes.map((member, i) => (
              <MemberCard key={member.nim} member={member} index={i} />
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HIERARCHY LEVEL 2: SEKRETARIS & BENDAHARA */}
        {/* ========================================================================= */}
        <div className="mb-24 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-6 mb-8 border-t border-white/5 pt-10">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-cream" />
              <h3 className="font-heading font-bold text-xs sm:text-sm text-slate-300 uppercase tracking-wider">
                Sekretaris
              </h3>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-cream" />
              <h3 className="font-heading font-bold text-xs sm:text-sm text-slate-300 uppercase tracking-wider">
                Bendahara
              </h3>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[...sekretaris, ...bendahara].map((member, i) => (
              <MemberCard key={member.nim} member={member} index={i} />
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HIERARCHY LEVEL 3: DIVISI KERJA */}
        {/* ========================================================================= */}
        <div className="border-t border-white/5 pt-16 space-y-16">
          
          {/* Divisi Acara */}
          <div>
            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-white/5">
              <Calendar className="w-4 h-4 text-gold" />
              <h3 className="font-heading font-bold text-sm text-slate-200 uppercase tracking-wider">
                Divisi Acara
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {acara.map((member, i) => (
                <MemberCard key={member.nim} member={member} index={i} />
              ))}
            </div>
          </div>

          {/* Divisi Humas */}
          <div>
            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-white/5">
              <Megaphone className="w-4 h-4 text-gold" />
              <h3 className="font-heading font-bold text-sm text-slate-200 uppercase tracking-wider">
                Divisi Hubungan Masyarakat (Humas)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl">
              {humas.map((member, i) => (
                <MemberCard key={member.nim} member={member} index={i} />
              ))}
            </div>
          </div>

          {/* Divisi PDD */}
          <div>
            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-white/5">
              <Camera className="w-4 h-4 text-gold" />
              <h3 className="font-heading font-bold text-sm text-slate-200 uppercase tracking-wider">
                Divisi Publikasi, Desain, dan Dokumentasi (PDD)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {pdd.map((member, i) => (
                <MemberCard key={member.nim} member={member} index={i} />
              ))}
            </div>
          </div>

          {/* Divisi Perkap */}
          <div>
            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-white/5">
              <Wrench className="w-4 h-4 text-gold" />
              <h3 className="font-heading font-bold text-sm text-slate-200 uppercase tracking-wider">
                Divisi Peralatan & Perlengkapan (Perkap)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl">
              {perkap.map((member, i) => (
                <MemberCard key={member.nim} member={member} index={i} />
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Interactive Profile Detail Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-dark/85 backdrop-blur-md"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-full max-w-xl glassmorphism rounded-[32px] overflow-hidden p-8 relative border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors duration-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mt-4">
                {/* Photo */}
                <div className="w-36 h-36 rounded-[24px] overflow-hidden relative border-2 border-gold/30 shrink-0 bg-slate-800 shadow-lg">
                  <Image
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    fill
                    className="object-cover pointer-events-none"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 text-center sm:text-left">
                  <span className="inline-block text-[10px] uppercase tracking-wider text-gold font-bold mb-2.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/15">
                    {selectedMember.position}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl text-white">
                    {selectedMember.name}
                  </h3>
                  <p className="text-sm text-cream/70 font-mono tracking-wider mt-1.5">
                    NIM. {selectedMember.nim}
                  </p>
                  
                  <div className="h-px bg-white/10 my-4" />
                  
                  <p className="text-sm font-semibold text-green-400">
                    Program Studi: <span className="text-slate-300 font-normal">{selectedMember.major}</span>
                  </p>
                  <p className="text-sm font-semibold text-green-400 mt-2">
                    Universitas: <span className="text-slate-300 font-normal">{selectedMember.university}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
