import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import AIRecommendations from "@/components/ai-recommendations";
import FeaturedOutfits from "@/components/featured-outfits";
import ProductDiscovery from "@/components/product-discovery";
import FloatingCart from "@/components/floating-cart";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HeroSection />
      <AIRecommendations />
      <FeaturedOutfits />
      <ProductDiscovery />
      <FloatingCart />
      <Footer />
    </div>
  );
}
