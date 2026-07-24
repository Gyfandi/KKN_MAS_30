"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { location } from "@/data/location";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#home" },
    { name: "Tim Kami", href: "#team" },
    { name: "Program Kerja", href: "#programs" },
    { name: "Lokasi Posko", href: "#location" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? "py-4 bg-primary-navy/80 backdrop-blur-md shadow-lg border-b border-white/5"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo and Brand */}
        <Link href="#home" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-110">
            <Image
              src={site.logo}
              alt={`Logo ${site.title}`}
              fill
              sizes="36px"
              priority
              className="object-contain drop-shadow-[0_0_8px_rgba(215,156,22,0.3)]"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg leading-tight tracking-tight text-white group-hover:text-gold transition-colors duration-300">
              {site.title}
            </span>
            <span className="text-[10px] text-cream/70 tracking-widest uppercase font-semibold">
              {location.village}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-gold transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA or Secondary Action */}
        <div className="hidden md:block">
          <Link
            href="#programs"
            className="px-5 py-2.5 bg-gradient-to-r from-gold to-yellow-600 hover:from-yellow-600 hover:to-gold text-slate-950 text-sm font-semibold rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            Jelajahi Program
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/30"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Slidedown */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glassmorphism transition-all duration-300 ease-in-out origin-top ${
          isMobileMenuOpen
            ? "opacity-100 scale-y-100 pointer-events-auto py-6"
            : "opacity-0 scale-y-0 pointer-events-none h-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-gold transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#programs"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-6 py-2.5 bg-gradient-to-r from-gold to-yellow-600 text-slate-950 text-sm font-semibold rounded-full shadow-md hover:scale-105 transition-all duration-300"
          >
            Jelajahi Program
          </Link>
        </nav>
      </div>
    </header>
  );
}
