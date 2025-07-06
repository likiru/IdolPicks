import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";
import ProductCard from "./product-card";
import type { Product } from "@shared/schema";

export default function ProductDiscovery() {
  const [filters, setFilters] = useState({
    category: "",
    idol: "",
    event: "",
  });

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      
      const response = await fetch(`/api/products?${params}`);
      if (!response.ok) throw new Error("Failed to fetch products");
      return response.json();
    },
  });

  const updateFilter = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value === "all" ? "" : value }));
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-korean">
            Discover Fashion Items
          </h2>
          <p className="text-lg text-gray-600">
            Browse thousands of items worn by your favorite K-POP idols
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-8 p-6 bg-gray-50 rounded-2xl">
          <Select value={filters.category} onValueChange={(value) => updateFilter('category', value)}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="sweater">Sweater</SelectItem>
              <SelectItem value="shoes">Shoes</SelectItem>
              <SelectItem value="accessories">Accessories</SelectItem>
              <SelectItem value="jacket">Jacket</SelectItem>
              <SelectItem value="dress">Dress</SelectItem>
              <SelectItem value="bag">Bag</SelectItem>
              <SelectItem value="jewelry">Jewelry</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={filters.idol} onValueChange={(value) => updateFilter('idol', value)}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Idols" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Idols</SelectItem>
              <SelectItem value="blackpink">BLACKPINK</SelectItem>
              <SelectItem value="bts">BTS</SelectItem>
              <SelectItem value="twice">TWICE</SelectItem>
              <SelectItem value="iu">IU</SelectItem>
              <SelectItem value="red velvet">Red Velvet</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={filters.event} onValueChange={(value) => updateFilter('event', value)}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Events" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              <SelectItem value="music video">Music Videos</SelectItem>
              <SelectItem value="performance">Performances</SelectItem>
              <SelectItem value="airport fashion">Airport Fashion</SelectItem>
              <SelectItem value="red carpet">Red Carpet</SelectItem>
              <SelectItem value="concert">Concert</SelectItem>
            </SelectContent>
          </Select>
          
          <Button className="ml-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg">
            <Filter className="mr-2 w-4 h-4" />
            Apply Filters
          </Button>
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-t-xl"></div>
                <div className="bg-white p-4 rounded-b-xl border">
                  <div className="h-3 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg">
            Load More Items
          </Button>
        </div>
      </div>
    </section>
  );
}
