import React, { useState } from "react";
import { MessageCircle, Phone, Instagram, Send, CheckCircle, Mail, MapPin, ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "handmade-gifts",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        // Reset state after a delay or let the success card stay
      }, 5000);
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      category: "handmade-gifts",
      message: "",
    });
    setIsSubmitted(false);
  };

  const getWhatsAppLink = () => {
    const message = encodeURIComponent(
      `Hello Shaveta! I would like to inquire about a custom commission:
- Name: ${formData.name || "Inquirer"}
- Category: ${formData.category}
- Details: ${formData.message || "I would love to view custom catalogs."}`
    );
    return `https://wa.me/919999999999?text=${message}`;
  };

  return (
    <section id="contact" className="py-20 bg-white overflow-hidden border-b border-natural-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-natural-gold block">Get In Touch</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-natural-primary tracking-tight">
            Start Your Custom Order
          </h2>
          <div className="w-16 h-1 bg-natural-gold rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-natural-muted leading-relaxed max-w-xl mx-auto">
            Ready to add a golden, creative touch to your upcoming festival, wedding, or home space? Send us an inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column - Contact Form & Success Card */}
          <div className="lg:col-span-7 bg-[#F9F4EE] p-8 sm:p-10 rounded-3xl border border-natural-border/55 shadow-sm">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-xl text-natural-primary">Custom Commission Form</h3>
                  <p className="text-xs text-natural-muted font-sans">
                    Fill this out to outline your custom requirements. You can also directly open on WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-natural-primary uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Meera Nair"
                      className="w-full px-4 py-3 bg-white border border-natural-border rounded-xl focus:outline-none focus:border-natural-gold text-natural-dark text-sm font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-natural-primary uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 99999 99999"
                      className="w-full px-4 py-3 bg-white border border-natural-border rounded-xl focus:outline-none focus:border-natural-gold text-natural-dark text-sm font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-natural-primary uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="meera@example.com"
                      className="w-full px-4 py-3 bg-white border border-natural-border rounded-xl focus:outline-none focus:border-natural-gold text-natural-dark text-sm font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-natural-primary uppercase tracking-wider mb-2">
                      Product Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-natural-border rounded-xl focus:outline-none focus:border-natural-gold text-natural-dark text-sm font-sans"
                    >
                      <option value="handmade-gifts">Handmade Gifts</option>
                      <option value="home-decor">Home Decor</option>
                      <option value="festival-decoration">Festival Decoration</option>
                      <option value="customized-art">Customized Art</option>
                      <option value="birthday-wedding">Birthday & Wedding Decor</option>
                      <option value="diy-craft-items">DIY Craft Items</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-natural-primary uppercase tracking-wider mb-2">
                    Inquiry Details / Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe what you would like Shaveta to make (e.g., sizes, color themes, names, dates)..."
                    className="w-full px-4 py-3 bg-white border border-natural-border rounded-xl focus:outline-none focus:border-natural-gold text-natural-dark text-sm font-sans"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-natural-gold hover:bg-natural-gold-hover text-white font-bold px-8 py-3.5 rounded-xl shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>Send Message</span>
                  </button>
                  <span className="text-natural-muted font-sans text-xs">or</span>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 border border-green-600 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-white fill-current" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center border border-green-200/50">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-natural-primary">Inquiry Received with Love!</h3>
                  <p className="text-natural-muted font-sans text-sm max-w-md mx-auto">
                    Thank you, <strong className="text-natural-primary">{formData.name}</strong>. Shaveta has logged your request for <strong className="text-natural-primary font-semibold">{formData.category.replace("-", " ")}</strong>. We will review details and connect with you shortly!
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xs pt-4">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-50 hover:bg-green-600 text-white font-bold py-3 rounded-xl shadow flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Urgent? WhatsApp Now</span>
                  </a>
                  <button
                    onClick={handleResetForm}
                    className="w-full text-xs font-bold text-natural-muted hover:text-natural-primary py-3 cursor-pointer"
                  >
                    Fill another form
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Direct Contacts & FAQ Accordion */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick social card contacts */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-xl text-natural-primary font-sans">Direct Connections</h3>
              
              <div className="grid grid-cols-1 gap-4">
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-white border border-natural-border rounded-2xl shadow-xs hover:border-green-300 transition-all flex items-center gap-4 group"
                >
                  <div className="p-3 bg-green-50 rounded-xl text-green-600 group-hover:bg-green-100 duration-200">
                    <MessageCircle className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-natural-muted font-sans uppercase">WhatsApp Support</span>
                    <strong className="block text-natural-primary text-sm group-hover:text-green-700 transition-colors">+91 99999 99999</strong>
                  </div>
                </a>

                <a
                  href="tel:+919999999999"
                  className="p-5 bg-white border border-natural-border rounded-2xl shadow-xs hover:border-natural-gold transition-all flex items-center gap-4 group"
                >
                  <div className="p-3 bg-[#FCF9F6] rounded-xl text-natural-gold group-hover:bg-amber-100 duration-200">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-natural-muted font-sans uppercase">Call Inquiries</span>
                    <strong className="block text-natural-primary text-sm group-hover:text-natural-gold transition-colors">+91 99999 99999</strong>
                  </div>
                </a>

                <a
                  href="https://instagram.com/shaveta_creative_corner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-white border border-natural-border rounded-2xl shadow-xs hover:border-pink-300 transition-all flex items-center gap-4 group"
                >
                  <div className="p-3 bg-pink-50 rounded-xl text-pink-600 group-hover:bg-pink-100 duration-200">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-natural-muted font-sans uppercase">Instagram DM</span>
                    <strong className="block text-natural-primary text-sm group-hover:text-pink-700 transition-colors">@shaveta_creative_corner</strong>
                  </div>
                </a>
              </div>
            </div>

            {/* General location descriptors */}
            <div className="p-6 bg-[#FCF9F6] border border-natural-border/50 rounded-2xl space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-natural-gold mt-1 shrink-0" />
                <p className="text-natural-dark font-sans text-xs sm:text-sm">
                  We are based in <strong>Chandigarh, India</strong>, shipping customized art works and gift trays Pan-India safe and fast.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-natural-gold mt-1 shrink-0" />
                <p className="text-natural-dark font-sans text-xs sm:text-sm">
                  Business queries: <strong className="text-natural-primary leading-none hover:underline">shavetacrafts@gmail.com</strong>
                </p>
              </div>
            </div>

            {/* Accordion FAQ Block */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-natural-primary flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-natural-gold" />
                <span>Frequently Answered Questions</span>
              </h3>
              
              <div className="space-y-2">
                {FAQS.map((faq) => (
                  <div key={faq.id} className="border border-natural-border rounded-xl overflow-hidden bg-white shadow-xs">
                    <button
                      onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                      className="w-full text-left p-4 flex items-center justify-between font-serif font-semibold text-natural-primary hover:text-natural-gold text-sm focus:outline-none cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-natural-muted transition-transform ${
                          activeFaq === faq.id ? "rotate-180 text-natural-gold" : ""
                        }`}
                      />
                    </button>
                    {activeFaq === faq.id && (
                      <div className="px-4 pb-4 pt-1 text-xs text-natural-muted font-sans leading-relaxed border-t border-natural-border/30">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
