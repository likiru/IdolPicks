import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="gradient-bg w-10 h-10 rounded-xl flex items-center justify-center">
                <span className="text-white">⭐</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-korean">K-Style Hub</h3>
                <p className="text-sm text-gray-300">AI Fashion Discovery</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Discover and shop K-POP fashion with AI-powered recommendations from your favorite idols.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 p-0">
                📷
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 p-0">
                🐦
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 p-0">
                🎵
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 p-0">
                📺
              </Button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Discover</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Trending Items</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Idol Collections</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Recommendations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Style Guide</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Stay Updated</h4>
            <p className="text-gray-300 mb-4">Get the latest K-POP fashion trends and AI recommendations.</p>
            <div className="flex">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder-gray-400 rounded-l-lg rounded-r-none focus:border-purple-500"
              />
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-l-none">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © 2024 K-Style Hub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
