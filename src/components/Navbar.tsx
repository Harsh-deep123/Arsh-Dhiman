import React, { useState, useEffect } from "react";
import { Menu, X, Heart } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection
      const sections = ["hero", "about", "categories", "gallery", "why-choose-us", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "About", href: "#about", id: "about" },
    { label: "Categories", href: "#categories", id: "categories" },
    { label: "Gallery", href: "#gallery", id: "gallery" },
    { label: "Why Us", href: "#why-choose-us", id: "why-choose-us" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // height of navbar
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
      setIsOpen(false);
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-natural-border py-3"
          : "bg-white/80 backdrop-blur-sm border-b border-natural-border/40 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo on the Left */}
          <a
            href="#hero"
            onClick={(e) => handleScrollTo(e, "#hero")}
            className="flex items-center gap-3 group"
            id="navbar-logo-link"
          >
            <div className="relative w-11 h-11 bg-white rounded-full p-1 overflow-hidden border border-natural-border shadow-xs transition-transform group-hover:scale-105">
              <img
                src="/src/assets/images/shaveta_logo_1781937375769.jpg"
                alt="Shaveta Creative Corner Logo"
                className="w-full h-full object-contain filter hover:brightness-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg leading-tight text-natural-primary tracking-wide group-hover:text-natural-gold transition-colors">
                Shaveta
              </span>
              <span className="font-sans font-semibold text-[10px] uppercase text-natural-gold tracking-widest leading-none">
                Creative Corner
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`font-sans text-sm font-medium transition-all relative py-1 ${
                  activeSection === link.id
                    ? "text-natural-gold font-bold"
                    : "text-natural-olive hover:text-natural-gold"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-natural-gold rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* Right action button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="bg-natural-gold hover:bg-natural-gold-hover text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-xs hover:shadow-md transition-all flex items-center gap-2 group border border-natural-gold"
            >
              <Heart className="w-3.5 h-3.5 text-white group-hover:scale-125 transition-transform fill-current" />
              <span>Get Free Quote</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-natural-olive hover:text-natural-primary focus:outline-none p-1.5 rounded-lg border border-natural-border hover:bg-natural-cream"
              aria-expanded={isOpen}
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-natural-border shadow-xl py-4 px-6 space-y-3 transition-all">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className={`block py-2 font-medium text-natural-dark hover:text-natural-gold border-b border-stone-50 last:border-0 ${
                activeSection === link.id ? "text-natural-gold font-bold" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="w-full text-center block bg-natural-gold hover:bg-natural-gold-hover text-white font-medium py-3 rounded-xl shadow-md flex items-center justify-center gap-2"
          >
            <Heart className="w-4 h-4 fill-current text-white" />
            <span>Contact Us Now</span>
          </a>
        </div>
      )}
    </nav>
  );
}
