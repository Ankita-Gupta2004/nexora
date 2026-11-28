import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import ProductShowcase from "../components/landing/ProductShowcase";
import FeaturesSection from "../components/landing/FeaturesSection";
import CTASection from "../components/landing/CTASection";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ProductShowcase />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </main>
  );
}
