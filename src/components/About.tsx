import React from "react";
import { CheckCircle, Heart, Award, ShieldCheck } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Heart className="w-5 h-5 text-natural-gold fill-natural-gold" />,
      title: "100% Crafted with Care",
      desc: "Every item is designed, cut, sewn, or painted by hand, infusing unique personality."
    },
    {
      icon: <Award className="w-5 h-5 text-natural-gold" />,
      title: "Premium Finishing",
      desc: "We use select luxury wooden bases, high-pigment golden paints, and premium materials."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-natural-primary" />,
      title: "Customized to Perfection",
      desc: "Tailored colors, customized calligraphy text, and personalized layout boards."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white border-y border-natural-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image & Showcase column */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Ambient gold frame box */}
            <div className="absolute inset-4 border border-natural-gold/30 rounded-2xl transform rotate-3 -z-10" />
            <div className="absolute inset-4 border border-natural-border/60 rounded-2xl transform -rotate-3 -z-10" />

            {/* Collage showing beautiful craft details */}
            <div className="relative bg-[#FCF9F6] p-4 rounded-2xl shadow-xl border border-natural-border max-w-sm">
              <img
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600"
                alt="Crafting and painting customized canvases"
                className="w-full h-80 object-cover rounded-xl shadow-xs filter saturate-[0.85] hover:saturate-100 transition-colors duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 md:-right-8 bg-white p-4 rounded-xl shadow-lg border border-natural-border max-w-[200px] hidden sm:block">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-2.5 h-2.5 bg-natural-gold rounded-full animate-ping"></div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#8A7A6C]">Our Motto</span>
                </div>
                <p className="font-serif text-natural-primary text-sm italic font-semibold leading-relaxed">
                  "Turning small raw ingredients into golden lifelong memories."
                </p>
              </div>
            </div>
          </div>

          {/* Copywriting Details Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase font-extrabold tracking-widest text-natural-gold">The Artisan Story</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-natural-primary tracking-tight">
                About Shaveta Creative Corner
              </h2>
              <div className="w-16 h-1 bg-natural-gold rounded-full mt-2" />
            </div>

            <p className="text-natural-dark font-sans text-sm sm:text-base leading-relaxed">
              Founded on the belief that raw materials have stories waiting to be told, <strong className="text-natural-primary font-bold">Shaveta Creative Corner</strong> is a boutique creative studio dedicated to handcrafted arts, customized festive decorations, and personalized keepsakes. 
            </p>

            <p className="text-natural-muted font-sans text-sm sm:text-base leading-relaxed">
              Whether you are preparing for a heartwarming wedding, looking for bespoke festival decoration items to illuminate your house, planning customized birthday themes, or selecting highly detailed customized frames for special friends, we conceptualize, model, and create items with flawless detail and organic materials.
            </p>

            {/* Micro Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-natural-border">
              {highlights.map((h, idx) => (
                <div key={idx} className="space-y-2 bg-[#F9F4EE] p-4 rounded-xl border border-natural-border/40 shadow-xs">
                  <div className="p-2 bg-white rounded-lg inline-block">
                    {h.icon}
                  </div>
                  <h4 className="font-sans font-bold text-natural-primary text-sm">{h.title}</h4>
                  <p className="text-natural-muted text-xs leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <p className="text-xs text-natural-muted/70 italic">
                * All raw wood, ribbons, fibers, clay, and paints used are eco-friendly, locally sourced, and finished with safe, durable varnishes.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
