// pages/index.js
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import ProductHighlights from "../components/ProductHighlights";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <Features />
        <ProductHighlights />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
