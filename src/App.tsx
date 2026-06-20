/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 select-none antialiased">
      {/* Sticky Top-Navbar with logo */}
      <Navbar />

      <main>
        {/* Hero Section with main brand logo & custom flatlay backdrop */}
        <Hero />

        {/* About narrative showcasing standard raw crafting elements */}
        <About />

        {/* Six required categories/services with elegant pastel blocks */}
        <Services />

        {/* Filters and image catalog gallery with visual hover zooms */}
        <Gallery />

        {/* Five core brand benefits with icons */}
        <WhyChooseUs />

        {/* Testimonials trust-building slide layout */}
        <Testimonials />

        {/* Inquiry form with custom WhatsApp redirect integration */}
        <Contact />
      </main>

      {/* Styled block footer with sitemaps and brand coordinates */}
      <Footer />
    </div>
  );
}

