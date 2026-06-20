import React from "react";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  const backgroundRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (backgroundRef.current) {
        const scrolled = window.scrollY;
        // Float the background image slightly downwards/upwards (e.g. 30%) with default scale
        backgroundRef.current.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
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
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-natural-bg"
    >
      {/* Background Graphic Asset with gentle fade overlay */}
      <div className="absolute inset-0 z-0">
        <img
          ref={backgroundRef}
          src="/src/assets/images/hero_craft_bg_1781937395517.jpg"
          alt="Shaveta Creative Corner Craft Background"
          className="w-full h-full object-cover scale-105 select-none pointer-events-none opacity-40 sm:opacity-50 xl:opacity-60 transition-transform origin-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-natural-bg via-natural-bg/95 to-transparent sm:bg-gradient-to-r sm:from-natural-bg/98 sm:to-natural-bg/70" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column (Visual copy and credentials) */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          
          {/* Subtle badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-neutral-100/80 border border-natural-border text-natural-primary text-xs font-bold rounded-full tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-natural-gold" />
            <span>Premium Bespoke Artistry</span>
          </div>

          <div className="relative">
            {/* Elegant brand font pairing */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-natural-primary tracking-tight leading-tight">
              Shaveta <br />
              <span className="text-natural-gold font-sans font-medium tracking-wide">Creative Corner</span>
            </h1>
            <p className="mt-4 font-outfit text-xl sm:text-2xl text-natural-olive font-normal italic">
              “Handmade Creativity for Every Occasion”
            </p>
          </div>

          <p className="max-w-xl text-natural-muted font-sans text-sm sm:text-base leading-relaxed">
            Welcome to India's home of custom-designed, premium handmade crafts, gorgeous personalized gifts, festive flower urlis, wedding keepsakes, and aesthetic art pieces shaped purely with love and quality wooden textures.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
            <a
              href="#gallery"
              onClick={(e) => handleScrollToSection(e, "#gallery")}
              className="w-full sm:w-auto bg-natural-primary hover:bg-black text-white font-medium text-sm px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
              id="hero-view-collection-btn"
            >
              <span>View Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, "#contact")}
              className="w-full sm:w-auto bg-white hover:bg-natural-cream text-natural-gold hover:text-natural-gold-hover border-2 border-natural-gold font-semibold text-sm px-8 py-3.5 rounded-full shadow-xs transition-all flex items-center justify-center gap-2"
              id="hero-contact-us-btn"
            >
              <Heart className="w-4 h-4 text-natural-gold fill-natural-gold" />
              <span>Contact Us</span>
            </a>
          </div>

          {/* Mini benefits panel */}
          <div className="grid grid-cols-3 gap-6 pt-6 sm:pt-8 border-t border-natural-border w-full max-w-md">
            <div>
              <span className="block text-2xl font-serif font-bold text-natural-gold">100%</span>
              <span className="text-xs text-natural-muted font-medium font-sans uppercase tracking-wider">Handcrafted</span>
            </div>
            <div>
              <span className="block text-2xl font-serif font-bold text-natural-gold">Custom</span>
              <span className="text-xs text-natural-muted font-medium font-sans uppercase tracking-wider">Designs</span>
            </div>
            <div>
              <span className="block text-2xl font-serif font-bold text-natural-gold">Fast</span>
              <span className="text-xs text-natural-muted font-medium font-sans uppercase tracking-wider">Pan India Delivery</span>
            </div>
          </div>
        </div>

        {/* Right column (Visual presentation of the logo with gorgeous pink threads/pins borders) */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative w-full max-w-sm sm:max-w-md aspect-square flex items-center justify-center">
            {/* Soft decorative background circles (feminine elements) */}
            <div className="absolute w-[80%] h-[80%] bg-natural-peach rounded-full blur-3xl opacity-60 animate-pulse" />
            <div className="absolute w-[60%] h-[60%] bg-natural-cream rounded-full blur-2xl opacity-60 animate-pulse delay-75" />

            {/* Glowing gold circular decoration border around the logo frame */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-natural-gold/40 p-6 animate-spin" style={{ animationDuration: '45s' }}></div>

            {/* Main Brand Logo Component */}
            <div className="relative bg-white/95 p-8 rounded-2xl shadow-xl border border-natural-border/50 backdrop-blur-md max-w-[280px] sm:max-w-[340px] transition-transform hover:scale-[1.02] inline-block text-center select-none shadow-gold/10">
              <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-natural-gold text-white text-[10px] uppercase font-bold tracking-widest px-3.5 py-1 rounded-full border border-natural-gold-hover">
                Main Brand Logo
              </span>
              
              <img
                src="/src/assets/images/shaveta_logo_1781937375769.jpg"
                alt="Shaveta Craft Brand Logo Large"
                className="w-full h-auto object-contain rounded-lg shadow-xs bg-white"
                referrerPolicy="no-referrer"
              />

              <div className="mt-4 pt-4 border-t border-natural-border space-y-1">
                <p className="font-serif font-semibold text-natural-primary text-sm italic">
                  Crafting Joy & Festive Magic
                </p>
                <div className="flex items-center justify-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 bg-natural-gold rounded-full animate-ping"></span>
                  <p className="text-[10px] uppercase text-natural-muted font-bold tracking-widest">
                    Available for Commissions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
