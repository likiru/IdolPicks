import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  showMatchScore?: boolean;
}

export default function ProductCard({ product, compact = false, showMatchScore = false }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist } = useWishlist();

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = () => {
    addToCart(product.id, 1);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      sweater: "bg-purple-100 text-purple-600",
      shoes: "bg-blue-100 text-blue-600",
      accessories: "bg-pink-100 text-pink-600",
      jacket: "bg-purple-100 text-purple-600",
      dress: "bg-purple-100 text-purple-600",
      bag: "bg-pink-100 text-pink-600",
      jewelry: "bg-pink-100 text-pink-600",
    };
    return colors[category.toLowerCase() as keyof typeof colors] || "bg-gray-100 text-gray-600";
  };

  if (compact) {
    return (
      <Card className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Badge className={getCategoryColor(product.category)}>
              {product.category}
            </Badge>
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-0 h-auto"
              onClick={handleWishlistToggle}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`} />
            </Button>
          </div>
          <h3 className="font-medium text-gray-900 text-sm mb-1">{product.name}</h3>
          <p className="text-xs text-gray-600 mb-2">{product.idol}</p>
          <div className="flex items-center justify-between">
            <span className="font-bold text-gray-900">${product.price}</span>
            <div className="flex items-center text-xs text-gray-500">
              <Star className="w-3 h-3 text-yellow-400 mr-1" />
              <span>{product.rating}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100">
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-2">
          <Badge className={getCategoryColor(product.category)}>
            {product.category}
          </Badge>
          <Button 
            variant="ghost" 
            size="sm" 
            className="p-0 h-auto"
            onClick={handleWishlistToggle}
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`} />
          </Button>
        </div>
        <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3">As seen on {product.idol}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">${product.price}</span>
          <Button 
            size="sm"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg"
            onClick={handleAddToCart}
          >
            Shop Now
          </Button>
        </div>
        <div className="mt-3 flex items-center text-sm text-gray-500">
          <Star className="w-4 h-4 text-yellow-400 mr-1" />
          <span>{product.rating}</span>
          {showMatchScore && (
            <>
              <span className="mx-2">•</span>
              <span>{product.matchScore}% match</span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
