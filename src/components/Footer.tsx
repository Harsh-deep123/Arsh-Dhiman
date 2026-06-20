import React from "react";
import { Heart, Instagram, MessageCircle, Phone, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-[#2C2520] text-[#E5DDD5]/80 pt-16 pb-8 border-t border-[#3D342E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3D342E]">
          
          {/* Column 1 - Brand Info */}
          <div className="md:col-span-4 space-y-5">
            <a
              href="#hero"
              onClick={(e) => handleScrollToSection(e, "#hero")}
              className="inline-flex items-center gap-3 group"
              id="footer-logo-link"
            >
              <div className="relative w-12 h-12 bg-white rounded-full p-1 overflow-hidden border border-natural-gold">
                <img
                  src="/src/assets/images/shaveta_logo_1781937375769.jpg"
                  alt="Shaveta Craft Logo In Footer Logo"
                  className="w-full h-full object-contain bg-white"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-white text-lg leading-tight tracking-wide">
                  Shaveta
                </span>
                <span className="font-sans font-semibold text-[10px] uppercase text-natural-gold tracking-widest leading-none">
                  Creative Corner
                </span>
              </div>
            </a>
            <p className="text-[#E5DDD5]/60 font-sans text-xs sm:text-sm leading-relaxed">
              Crafting premium custom-made greeting frames, festive oil stand planters, sweet customized keepsakes, and breathtaking canvas watercolors with meticulous devotion.
            </p>
            {/* Socials Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[#3D342E] hover:bg-green-600 text-[#E5DDD5]/90 hover:text-white rounded-full transition-colors cursor-pointer"
                title="WhatsApp Direct Inquiries"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
              <a
                href="tel:+919999999999"
                className="p-2 bg-[#3D342E] hover:bg-natural-gold text-[#E5DDD5]/90 hover:text-white rounded-full transition-colors"
                title="Call Hotline"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/shaveta_creative_corner"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[#3D342E] hover:bg-pink-600 text-[#E5DDD5]/90 hover:text-white rounded-full transition-colors cursor-pointer"
                title="Instagram Posts"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="md:col-span-3 space-y-4 md:pl-8">
            <h4 className="font-serif font-bold text-white text-sm tracking-wider uppercase">
              Explore Sitemap
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => handleScrollToSection(e, "#hero")}
                  className="hover:text-natural-gold transition-colors"
                >
                  Home Stage
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScrollToSection(e, "#about")}
                  className="hover:text-natural-gold transition-colors"
                >
                  Our Philosophy
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  onClick={(e) => handleScrollToSection(e, "#categories")}
                  className="hover:text-natural-gold transition-colors"
                >
                  Services & Specialties
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => handleScrollToSection(e, "#gallery")}
                  className="hover:text-natural-gold transition-colors"
                >
                  Catalog Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollToSection(e, "#contact")}
                  className="hover:text-natural-gold transition-colors"
                >
                  Contact & FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Contact Coordinates */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-serif font-bold text-white text-sm tracking-wider uppercase">
              Get in Touch
            </h4>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-[#E5DDD5]/80">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-natural-gold" />
                <span>+91 99999 99999</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-natural-gold" />
                <span className="break-all">shavetacrafts@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-3.5 h-3.5 text-natural-peach fill-natural-peach" />
                <span>Chandigarh, India</span>
              </li>
            </ul>
          </div>

          {/* Column 4 - Newsletter SignUp */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-white text-sm tracking-wider uppercase">
              Weekly Creative Digest
            </h4>
            <p className="text-[#E5DDD5]/60 font-sans text-xs leading-relaxed">
              Join our beautiful newsletter block to receive beginner DIY craft tutorials, diwali festive decoration ideas, and early bird custom preorder slots!
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row items-stretch gap-2"
              id="footer-newsletter-form"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="px-4 py-2 bg-[#3D342E] rounded-lg text-xs text-stone-100 focus:outline-none focus:ring-1 focus:ring-natural-gold w-full border border-transparent focus:border-natural-gold/50"
              />
              <button
                type="submit"
                className="bg-natural-gold hover:bg-natural-gold-hover active:bg-[#C29E30] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright line & Scroll-To-Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#E5DDD5]/40 font-sans">
            <span>© 2026 Shaveta Creative Corner. Handcrafted with love & devotion.</span>
            <Heart className="w-3.5 h-3.5 text-natural-peach fill-natural-peach hover:scale-125 transition-transform" />
            <span>All rights reserved.</span>
          </div>
          
          <button
            onClick={handleScrollToTop}
            className="p-3 bg-[#3D342E] hover:bg-natural-gold text-stone-300 hover:text-white rounded-full transition-all focus:outline-none shadow-md cursor-pointer group"
            title="Scroll back up"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
