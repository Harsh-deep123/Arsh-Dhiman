import { useState, useEffect } from "react";
import { Maximize2, X, Heart, Sparkles, MessageCircle } from "lucide-react";
import { GALLERY_ITEMS } from "../data";

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [selectedDesc, setSelectedDesc] = useState<string | null>(null);

  // Sync filter when triggered by a custom event (clicking "Explore Items" from categories)
  useEffect(() => {
    const handleSetFilter = (e: Event) => {
      const categoryId = (e as CustomEvent).detail;
      if (categoryId) {
        setActiveTab(categoryId);
      }
    };

    window.addEventListener("set-gallery-filter", handleSetFilter);
    return () => window.removeEventListener("set-gallery-filter", handleSetFilter);
  }, []);

  const tabs = [
    { id: "all", label: "All Items" },
    { id: "handmade-gifts", label: "Handmade Gifts" },
    { id: "home-decor", label: "Home Decor" },
    { id: "festival-decoration", label: "Festival Decor" },
    { id: "customized-art", label: "Customized Art" },
    { id: "birthday-wedding", label: "Celebrations & Weddings" },
    { id: "diy-craft-items", label: "DIY Craft Kits" },
  ];

  const filteredItems =
    activeTab === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  const getWhatsAppLink = (itemName: string) => {
    const message = encodeURIComponent(
      `Hello Shaveta, I was exploring your Shaveta Creative Corner website and fell in love with the "${itemName}". I would like to inquire about its customization, pricing, and shipping options!`
    );
    return `https://wa.me/919999999999?text=${message}`; // Placeholder contact number as part of requirement
  };

  return (
    <section id="gallery" className="py-20 bg-[#FCF9F6] overflow-hidden border-b border-natural-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-natural-gold block">Exquisite Catalog</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-natural-primary tracking-tight">
            Handmade Collections
          </h2>
          <div className="w-16 h-1 bg-natural-gold rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-natural-muted leading-relaxed max-w-xl mx-auto">
            Browse our catalog logs, featuring refined keepsakes, festive arrangements, custom frame layout boards, and luxury gifts.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-natural-gold border-natural-gold text-white shadow-xs"
                  : "bg-white border-natural-border text-natural-olive hover:border-natural-gold hover:text-natural-gold"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl overflow-hidden border border-natural-border/50 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              id={`gallery-item-${item.id}`}
            >
              {/* Image Frame */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#F9F4EE]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Popularity ribbon tag */}
                {item.isPopular && (
                  <span className="absolute top-3 left-3 bg-natural-gold text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1 z-10 animate-pulse">
                    <Sparkles className="w-3 h-3 text-white fill-current" />
                    <span>Popular Best Seller</span>
                  </span>
                )}

                {/* Overlay actions on Hover */}
                <div className="absolute inset-0 bg-[#5C4D42]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedImage(item.imageUrl);
                      setSelectedTitle(item.title);
                      setSelectedDesc(item.description);
                    }}
                    className="p-3 bg-white hover:bg-natural-cream text-natural-primary hover:text-natural-gold rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
                    title="Zoom Image"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  <a
                    href={getWhatsAppLink(item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[#25D366] hover:bg-green-600 text-white rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                    title="Inquire via WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                  </a>
                </div>
              </div>

              {/* Info Frame */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-natural-gold">
                    {tabs.find((t) => t.id === item.category)?.label || "Specialty"}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-natural-primary group-hover:text-black transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-natural-muted text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-natural-border/35 flex items-center justify-between">
                  <span className="text-xs font-semibold text-natural-olive font-sans italic">
                    {item.priceRange}
                  </span>
                  <a
                    href={getWhatsAppLink(item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-natural-gold hover:text-[#B8962E] transition-colors"
                  >
                    <span>Inquire Custom</span>
                    <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Lightbox Dialog */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-[#5C4D42]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-3xl w-full bg-[#FCF9F6] rounded-3xl overflow-hidden shadow-2xl border border-natural-border"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-black/45 text-white hover:bg-black rounded-full shadow-md z-10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Image panel */}
                <div className="md:col-span-12 lg:col-span-7 bg-[#F9F4EE] aspect-square flex items-center justify-center">
                  <img
                    src={selectedImage}
                    alt={selectedTitle || "Product View"}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details panel */}
                <div className="md:col-span-12 lg:col-span-5 p-8 flex flex-col justify-between space-y-6 bg-white">
                  <div className="space-y-4">
                    <span className="px-3.5 py-1.5 bg-[#FFF2F0] text-natural-primary text-[10px] uppercase font-bold tracking-widest rounded-full border border-[#F5E1DE]">
                      Custom Craft Piece
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-natural-primary">
                      {selectedTitle}
                    </h3>
                    <p className="text-natural-muted text-sm leading-relaxed">
                      {selectedDesc}
                    </p>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-natural-border">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-natural-olive font-medium">Pricing:</span>
                      <strong className="text-natural-primary font-semibold italic">Made to order</strong>
                    </div>
                    
                    <a
                      href={getWhatsAppLink(selectedTitle || "")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-natural-gold hover:bg-natural-gold-hover text-white font-bold py-3 px-4 rounded-xl text-xs text-center shadow-xs flex items-center justify-center gap-2 group border border-natural-gold-hover transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-current text-white" />
                      <span>Inquire pricing & customize</span>
                    </a>
                    
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="w-full text-center text-xs text-natural-muted hover:text-black font-semibold py-2"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
