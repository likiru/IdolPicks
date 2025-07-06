import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import type { Outfit } from "@shared/schema";

export default function FeaturedOutfits() {
  const { data: outfits, isLoading } = useQuery<Outfit[]>({
    queryKey: ["/api/outfits"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-korean">
              Featured Idol Outfits
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-64 rounded-t-3xl"></div>
                <div className="bg-white p-6 rounded-b-3xl">
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "live":
        return <Badge className="bg-red-100 text-red-600">Live</Badge>;
      case "trending":
        return <Badge className="bg-green-100 text-green-600">Trending</Badge>;
      case "popular":
        return <Badge className="bg-yellow-100 text-yellow-600">Popular</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-600">{status}</Badge>;
    }
  };

  const getIdolInitials = (idol: string) => {
    return idol.split(" ").map(word => word[0]).join("").toUpperCase().slice(0, 2);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-korean">
              Featured Idol Outfits
            </h2>
            <p className="text-lg text-gray-600">
              Complete looks from recent music videos and performances
            </p>
          </div>
          <div className="mt-6 lg:mt-0">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg">
              View All Outfits
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outfits?.map((outfit) => (
            <Card key={outfit.id} className="bg-white rounded-3xl shadow-xl overflow-hidden card-hover">
              <img 
                src={outfit.imageUrl} 
                alt={`${outfit.idol} outfit`} 
                className="w-full h-64 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                    {getIdolInitials(outfit.idol)}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-gray-900">{outfit.idol}</h3>
                    <p className="text-sm text-gray-600">{outfit.event}</p>
                  </div>
                  <div className="ml-auto">
                    {getStatusBadge(outfit.status)}
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{outfit.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    <span>{outfit.itemCount} items</span> • 
                    <span> ${outfit.totalPrice} total</span>
                  </div>
                  <Button variant="ghost" className="text-purple-600 hover:text-pink-600 p-0">
                    Shop Look <ArrowRight className="ml-1 w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
