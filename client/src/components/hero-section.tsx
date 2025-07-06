import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="gradient-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 font-korean">
              Discover K-POP 
              <span className="block">Fashion Trends</span>
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              AI-powered fashion discovery inspired by your favorite K-POP idols. 
              Find and shop the exact looks from music videos, performances, and events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 font-semibold transform hover:scale-105 shadow-lg"
              >
                <span className="mr-2">✨</span>
                Get AI Recommendations
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold"
              >
                Browse Collections
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 animate-float">
              <img 
                src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500" 
                alt="Trendy K-POP inspired jacket" 
                className="rounded-2xl shadow-2xl w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500" 
                alt="K-POP style accessories" 
                className="rounded-2xl shadow-2xl w-full h-64 object-cover mt-8"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-pink-600 text-white px-4 py-2 rounded-full font-semibold text-sm animate-pulse">
              <span className="mr-1">🔥</span>
              Trending Now
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
