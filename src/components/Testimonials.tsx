import React from "react";
import { Star, Quote, Heart } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white overflow-hidden border-b border-natural-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-natural-gold block">Sweet Words</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-natural-primary tracking-tight">
            Client Testimonials
          </h2>
          <div className="w-16 h-1 bg-natural-gold rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-natural-muted leading-relaxed max-w-xl mx-auto">
            See how Shaveta's custom craft solutions make family milestones and festive events shine.
          </p>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-[#F9F4EE] p-8 rounded-3xl border border-natural-border/40 relative flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow group duration-300"
            >
              {/* Quote icon offset decorative */}
              <div className="absolute top-6 right-8 text-natural-gold/10 group-hover:text-natural-gold/20 duration-200">
                <Quote className="w-10 h-10 fill-current" />
              </div>

              <div className="space-y-4">
                {/* Stars list */}
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-natural-gold fill-natural-gold" />
                  ))}
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif font-bold text-natural-primary text-base italic leading-tight">
                    "{test.highlight}"
                  </h4>
                  <p className="text-natural-dark/95 font-sans text-xs sm:text-sm leading-relaxed">
                    {test.content}
                  </p>
                </div>
              </div>

              {/* Author profile block */}
              <div className="mt-8 pt-4 border-t border-natural-border flex items-center gap-4">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border border-natural-border shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-sans font-bold text-natural-primary text-sm leading-tight">
                    {test.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-natural-muted font-sans font-semibold uppercase tracking-wider">{test.role}</span>
                    <Heart className="w-2.5 h-2.5 text-natural-gold fill-natural-gold" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
