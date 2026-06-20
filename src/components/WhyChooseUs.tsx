import React from "react";
import { Heart, Sliders, DollarSign, Award, Truck } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Heart className="w-6 h-6 text-natural-gold fill-natural-gold" />,
      title: "Handmade with Love",
      desc: "Every stroke, knot, and wrap is carefully executed with personal affection. We don't mass produce; we craft unique emotions into existence."
    },
    {
      icon: <Sliders className="w-6 h-6 text-natural-gold" />,
      title: "Custom Designs",
      desc: "You have complete creative control. We tailor colors, text, materials, and framing layout boards precisely to make your idea perfectly real."
    },
    {
      icon: <DollarSign className="w-6 h-6 text-natural-primary" />,
      title: "Affordable Pricing",
      desc: "Get exquisite custom premium craftsmanship without a hefty designer studio markup. We offer reasonable quotes for premium luxury finishes."
    },
    {
      icon: <Award className="w-6 h-6 text-natural-primary" />,
      title: "Quality Finishing",
      desc: "Meticulous surface sanding, high-pigment acrylic paint overlays, real gold leaf gilding, and multi-layered weather protection sealants."
    },
    {
      icon: <Truck className="w-6 h-6 text-natural-olive" />,
      title: "Fast Delivery",
      desc: "Efficient processing of orders followed by premium layered boxing. We ship using top-tier air logistics partners safely all across India."
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-[#FCF9F6] overflow-hidden border-b border-natural-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left copy column */}
          <div className="lg:col-span-4 space-y-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="text-xs uppercase font-extrabold tracking-widest text-natural-gold block">Why Choose Shaveta</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-natural-primary tracking-tight leading-tight">
              Honoring Your Special Milestones
            </h2>
            <div className="w-16 h-1 bg-natural-gold rounded-full" />
            <p className="text-natural-muted font-sans text-xs sm:text-sm leading-relaxed">
              At Shaveta Creative Corner, we view crafts not as raw items, but as beautiful symbols of family celebrations, warmth, and memories. Here is why families and corporate collectors trust us for their creative desires.
            </p>

            <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-xs w-full max-w-sm hidden lg:block">
              <span className="text-natural-gold text-3xl font-serif font-extrabold">100%</span>
              <h4 className="font-sans font-bold text-natural-primary text-sm mt-1">Satisfaction Guarantee</h4>
              <p className="text-natural-muted text-xs leading-relaxed mt-1">
                We send high-definition photos and video clips of your customized pieces for approval before shipping.
              </p>
            </div>
          </div>

          {/* Right points grid column */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {points.map((point, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl border border-natural-border/40 shadow-xs hover:shadow-md group transition-all duration-200 hover:-translate-y-1"
                id={`why-point-${index}`}
              >
                <div className="p-3.5 bg-[#FCF9F6] rounded-xl inline-block group-hover:bg-[#FFF2F0] duration-200 mb-4 border border-natural-border/40">
                  {point.icon}
                </div>
                <h3 className="font-serif font-bold text-lg text-natural-primary group-hover:text-black transition-colors">
                  {point.title}
                </h3>
                <p className="text-natural-muted text-xs sm:text-sm leading-relaxed mt-2 font-sans">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
