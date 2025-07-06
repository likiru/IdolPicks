import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star } from "lucide-react";
import ProductCard from "./product-card";
import type { Product } from "@shared/schema";

export default function AIRecommendations() {
  const { data: recommendations, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/recommendations"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              <span className="mr-2">🤖</span>
              AI Powered
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-korean">
              Your Personal Style Recommendations
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-t-2xl"></div>
                <div className="bg-white p-5 rounded-b-2xl border">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
            <span className="mr-2">🤖</span>
            AI Powered
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-korean">
            Your Personal Style Recommendations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our AI analyzes your preferences and the latest K-POP trends to suggest perfect items for your style
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendations?.map((product) => (
            <ProductCard key={product.id} product={product} showMatchScore />
          ))}
        </div>
      </div>
    </section>
  );
}
