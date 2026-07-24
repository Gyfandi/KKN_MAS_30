"use client";

import { motion } from "framer-motion";
import { Mail, Phone, QrCode, Sparkles, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";
import { location } from "@/data/location";

export default function Contact() {
  const contactLinks = [
    {
      name: "Instagram resmi",
      label: site.contact.instagramLabel,
      href: site.contact.instagram,
      icon: (
        <svg className="w-5 h-5 text-pink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
      color: "hover:border-pink-500/30 hover:bg-pink-500/5",
    },
    {
      name: "Email koordinasi",
      label: site.contact.email,
      href: `mailto:${site.contact.email}`,
      icon: <Mail className="w-5 h-5 text-sky-400" />,
      color: "hover:border-sky-500/30 hover:bg-sky-500/5",
    },
    {
      name: "Hubungi Koordinator",
      label: site.contact.phone,
      href: `https://wa.me/${site.contact.phone.replace(/[^0-9]/g, "")}`,
      icon: <Phone className="w-5 h-5 text-emerald-400" />,
      color: "hover:border-emerald-500/30 hover:bg-emerald-500/5",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-bg-dark to-primary-navy/40 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            Media Informasi
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Hubungi Kami
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Terhubung langsung dengan tim pelaksana {site.title} {location.village} untuk saran, kerja sama, atau koordinasi program kerja.
          </p>
        </div>

        {/* Info Grid & QR Code Card */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          {/* Contact Links */}
          <div className="md:col-span-3 space-y-4">
            {contactLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md transition-all duration-300 group cursor-pointer ${link.color}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {link.icon}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-cream/60 tracking-wider block mb-1">
                      {link.name}
                    </span>
                    <span className="font-medium text-white sm:text-lg group-hover:text-gold transition-colors duration-300">
                      {link.label}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* QR Code Card */}
          <div className="md:col-span-2">
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glassmorphism p-8 rounded-[32px] border border-white/10 hover:border-gold/20 flex flex-col items-center text-center relative group overflow-hidden"
            >
              {/* Decorative light effect */}
              <div className="absolute -top-1/2 -left-1/2 w-64 h-64 bg-gold/5 rounded-full blur-[60px] pointer-events-none group-hover:bg-gold/10 transition-all duration-500" />

              <div className="p-3.5 bg-gold/10 rounded-2xl mb-4">
                <QrCode className="w-6 h-6 text-gold" />
              </div>
              <h4 className="font-heading font-bold text-lg text-white mb-1">QR Code Website</h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed max-w-[220px] mb-6">
                Scan kode di bawah untuk membagikan tautan landing page resmi {site.title}.
              </p>

              {/* Styled SVG QR Code */}
              <div className="p-4 bg-white rounded-2xl shadow-xl shadow-black/40 border border-slate-200">
                <svg
                  width="140"
                  height="140"
                  viewBox="0 0 29 29"
                  className="text-[#0D2B45]"
                  fill="currentColor"
                >
                  {/* Outer Frame & Alignment Blocks */}
                  <rect x="0" y="0" width="7" height="7" />
                  <rect x="1" y="1" width="5" height="5" fill="white" />
                  <rect x="2" y="2" width="3" height="3" />

                  <rect x="22" y="0" width="7" height="7" />
                  <rect x="23" y="1" width="5" height="5" fill="white" />
                  <rect x="24" y="2" width="3" height="3" />

                  <rect x="0" y="22" width="7" height="7" />
                  <rect x="1" y="23" width="5" height="5" fill="white" />
                  <rect x="2" y="24" width="3" height="3" />

                  {/* Aesthetic QR Data blocks */}
                  <rect x="9" y="0" width="2" height="2" />
                  <rect x="13" y="1" width="1" height="3" />
                  <rect x="15" y="0" width="3" height="1" />
                  <rect x="19" y="1" width="1" height="2" />

                  <rect x="9" y="4" width="3" height="1" />
                  <rect x="14" y="4" width="2" height="2" />
                  <rect x="18" y="5" width="2" height="1" />

                  <rect x="0" y="9" width="3" height="1" />
                  <rect x="4" y="8" width="1" height="3" />
                  <rect x="7" y="9" width="2" height="2" />
                  <rect x="10" y="8" width="4" height="1" />
                  <rect x="16" y="9" width="2" height="3" />
                  <rect x="19" y="8" width="1" height="2" />
                  <rect x="22" y="9" width="3" height="1" />
                  <rect x="26" y="8" width="2" height="3" />

                  <rect x="1" y="13" width="2" height="2" />
                  <rect x="5" y="12" width="3" height="1" />
                  <rect x="9" y="13" width="2" height="3" />
                  <rect x="13" y="12" width="2" height="2" />
                  <rect x="17" y="13" width="1" height="1" />
                  <rect x="20" y="13" width="4" height="2" />

                  <rect x="0" y="17" width="2" height="1" />
                  <rect x="3" y="16" width="3" height="2" />
                  <rect x="7" y="18" width="1" height="3" />
                  <rect x="10" y="17" width="2" height="1" />
                  <rect x="14" y="16" width="1" height="3" />
                  <rect x="17" y="17" width="3" height="1" />
                  <rect x="22" y="16" width="2" height="3" />
                  <rect x="25" y="17" width="3" height="1" />

                  <rect x="9" y="22" width="1" height="3" />
                  <rect x="11" y="24" width="3" height="1" />
                  <rect x="16" y="22" width="4" height="2" />
                  <rect x="15" y="25" width="2" height="3" />
                  <rect x="18" y="26" width="3" height="1" />
                  <rect x="22" y="24" width="2" height="2" />
                  <rect x="26" y="23" width="2" height="4" />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Elegant Footer */}
        <div className="h-px bg-white/10 my-16" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center text-xs text-slate-400 font-light">
          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7 transition-all duration-300">
              <Image
                src={site.logo}
                alt={`Logo ${site.title}`}
                fill
                sizes="28px"
                className="object-contain drop-shadow-[0_0_6px_rgba(215,156,22,0.2)]"
              />
            </div>
            <span>
              &copy; {new Date().getFullYear()} {site.title} {location.village}. All rights reserved.
            </span>
          </div>
          <div>
            <span>Dibuat dengan dedikasi untuk pemberdayaan masyarakat & ketahanan pangan.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
