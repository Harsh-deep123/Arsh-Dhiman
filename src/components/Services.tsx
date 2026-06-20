import React from "react";
import * as Icons from "lucide-react";
import { SERVICE_CATEGORIES } from "../data";

export default function Services() {
  // Simple helper to load icon dynamically by name
  const renderIcon = (name: string, className: string) => {
    const IconComponent = (Icons as any)[name];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <Icons.HelpCircle className={className} />;
  };

  const handleScrollToGallery = (e: React.MouseEvent<HTMLAnchorElement>, categoryId: string) => {
    e.preventDefault();
    const target = document.querySelector("#gallery");
    if (target) {
      const offset = 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });

      // Dispatch a custom event to update gallery filter
      const event = new CustomEvent("set-gallery-filter", { detail: categoryId });
      window.dispatchEvent(event);
    }
  };

  return (
    <section id="categories" className="py-20 bg-[#FCF9F6] border-b border-natural-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-natural-gold block">Our Specialties</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-natural-primary tracking-tight">
            Creative Craft Specialties
          </h2>
          <div className="w-16 h-1 bg-natural-gold rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-natural-muted leading-relaxed max-w-xl mx-auto">
            Explore our main creative horizons. Choose any category to view our corresponding handcrafted collection pieces.
          </p>
        </div>

        {/* 6 Category Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_CATEGORIES.map((cat, index) => {
            // Map index to elegant Natural Tones
            const tonePresets = [
              { bg: "bg-[#F0F7F2] hover:bg-[#E2ECE4]", actionBg: "bg-white", border: "border-[#DFE7E1]", text: "text-[#4A5D4E]" },
              { bg: "bg-[#F0F2F7] hover:bg-[#E2E5EC]", actionBg: "bg-white", border: "border-[#DFE1E7]", text: "text-[#4E545D]" },
              { bg: "bg-[#F7F0F0] hover:bg-[#ECE2E2]", actionBg: "bg-white", border: "border-[#E7DFDF]", text: "text-[#5D4E4E]" },
              { bg: "bg-[#F7F6F0] hover:bg-[#ECEBE2]", actionBg: "bg-white", border: "border-[#E7E6DF]", text: "text-[#5D5C4E]" },
              { bg: "bg-[#FFF2F0] hover:bg-[#FCE6E3]", actionBg: "bg-white", border: "border-[#FBE1DF]", text: "text-[#8C5A53]" },
              { bg: "bg-[#F9F4EE] hover:bg-[#EFE6DB]", actionBg: "bg-white", border: "border-[#E8DCC4]", text: "text-[#7A6B5D]" }
            ];
            const preset = tonePresets[index % tonePresets.length];

            return (
              <div
                key={cat.id}
                className={`group hover:scale-[1.02] p-8 rounded-3xl border ${preset.border} transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md ${preset.bg}`}
              >
                <div className="space-y-4">
                  {/* Dynamically assigned Icon frame */}
                  <div className={`p-4 rounded-xl border bg-white inline-block shadow-xs ${preset.text} ${preset.border}`}>
                    {renderIcon(cat.iconName, "w-6 h-6 stroke-[2]")}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl text-natural-primary group-hover:text-black transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-natural-dark/90 font-sans text-sm leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-dashed border-natural-border flex items-center justify-between">
                  <span className="text-xs font-semibold text-natural-muted font-sans uppercase tracking-wider">
                    Bespoke Handiwork
                  </span>
                  
                  <a
                    href="#gallery"
                    onClick={(e) => handleScrollToGallery(e, cat.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-natural-primary hover:text-black group-hover:translate-x-1 transition-transform"
                  >
                    <span>Explore Items</span>
                    <Icons.ArrowUpRight className="w-3.5 h-3.5 text-natural-gold" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Customized commissions reminder panel */}
        <div className="mt-16 bg-white rounded-3xl border border-natural-border p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="font-serif font-semibold text-natural-primary text-lg">
              Have a unique custom concept in mind?
            </h4>
            <p className="text-natural-muted font-sans text-xs sm:text-sm">
              We design fully personalized decoration cards, customized canvas layouts, and premium keepsake shapes based on your needs.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="whitespace-nowrap bg-natural-gold hover:bg-natural-gold-hover text-white text-xs font-bold px-6 py-3 rounded-full shadow-xs hover:shadow-md transition-all flex items-center gap-2 group border border-natural-gold"
          >
            <span>Commission Custom Design</span>
            <Icons.Scissors className="w-3.5 h-3.5 text-white group-hover:rotate-12 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}
