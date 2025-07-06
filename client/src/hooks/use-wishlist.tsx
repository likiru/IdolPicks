import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { WishlistItem, Product } from "@shared/schema";

type WishlistItemWithProduct = WishlistItem & { product: Product };

export function useWishlist() {
  const [sessionId] = useState(() => {
    const stored = localStorage.getItem('sessionId');
    if (stored) return stored;
    const newId = Math.random().toString(36).substr(2, 9);
    localStorage.setItem('sessionId', newId);
    return newId;
  });

  const queryClient = useQueryClient();

  const { data: wishlistItems = [], isLoading } = useQuery<WishlistItemWithProduct[]>({
    queryKey: ["/api/wishlist"],
    queryFn: async () => {
      const response = await fetch("/api/wishlist", {
        headers: { 'x-session-id': sessionId }
      });
      if (!response.ok) throw new Error("Failed to fetch wishlist");
      return response.json();
    },
  });

  const addToWishlistMutation = useMutation({
    mutationFn: async (productId: number) => {
      return apiRequest("POST", "/api/wishlist", { productId }, {
        headers: { 'x-session-id': sessionId }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
    },
  });

  const removeFromWishlistMutation = useMutation({
    mutationFn: async (productId: number) => {
      return apiRequest("DELETE", `/api/wishlist/${productId}`, undefined, {
        headers: { 'x-session-id': sessionId }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
    },
  });

  const addToWishlist = (productId: number) => {
    addToWishlistMutation.mutate(productId);
  };

  const removeFromWishlist = (productId: number) => {
    removeFromWishlistMutation.mutate(productId);
  };

  const isInWishlist = (productId: number) => {
    return wishlistItems.some(item => item.productId === productId);
  };

  return {
    wishlistItems,
    isLoading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    isAddingToWishlist: addToWishlistMutation.isPending,
  };
}
