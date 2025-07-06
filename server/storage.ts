import { 
  products, outfits, cartItems, wishlistItems,
  type Product, type InsertProduct,
  type Outfit, type InsertOutfit,
  type CartItem, type InsertCartItem,
  type WishlistItem, type InsertWishlistItem
} from "@shared/schema";

export interface IStorage {
  // Products
  getProducts(filters?: { category?: string; idol?: string; event?: string; minPrice?: number; maxPrice?: number }): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Outfits
  getOutfits(): Promise<Outfit[]>;
  getOutfit(id: number): Promise<Outfit | undefined>;
  createOutfit(outfit: InsertOutfit): Promise<Outfit>;
  
  // Cart
  getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: number, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: number): Promise<boolean>;
  clearCart(sessionId: string): Promise<void>;
  
  // Wishlist
  getWishlistItems(sessionId: string): Promise<(WishlistItem & { product: Product })[]>;
  addToWishlist(item: InsertWishlistItem): Promise<WishlistItem>;
  removeFromWishlist(productId: number, sessionId: string): Promise<boolean>;
  
  // AI Recommendations
  getRecommendations(sessionId?: string): Promise<Product[]>;
}

export class MemStorage implements IStorage {
  private products: Map<number, Product>;
  private outfits: Map<number, Outfit>;
  private cartItems: Map<number, CartItem>;
  private wishlistItems: Map<number, WishlistItem>;
  private currentProductId: number;
  private currentOutfitId: number;
  private currentCartId: number;
  private currentWishlistId: number;

  constructor() {
    this.products = new Map();
    this.outfits = new Map();
    this.cartItems = new Map();
    this.wishlistItems = new Map();
    this.currentProductId = 1;
    this.currentOutfitId = 1;
    this.currentCartId = 1;
    this.currentWishlistId = 1;
    
    this.seedData();
  }

  private seedData() {
    // Seed sample K-POP fashion products
    const sampleProducts: (InsertProduct & { id: number })[] = [
      {
        id: 1,
        name: "Oversized Knit Sweater",
        description: "Cozy oversized sweater perfect for casual K-POP inspired looks",
        price: "89.00",
        category: "Sweater",
        imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        idol: "BLACKPINK Jennie",
        event: "Airport Fashion",
        rating: "4.8",
        matchScore: 95,
        tags: ["oversized", "cozy", "casual"]
      },
      {
        id: 2,
        name: "Platform Sneakers",
        description: "Trendy platform sneakers for elevated street style",
        price: "156.00",
        category: "Shoes",
        imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        idol: "BTS Jimin",
        event: "Music Video",
        rating: "4.9",
        matchScore: 92,
        tags: ["platform", "trendy", "streetwear"]
      },
      {
        id: 3,
        name: "Statement Earrings",
        description: "Bold statement earrings to complete your K-POP look",
        price: "34.00",
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        idol: "TWICE Sana",
        event: "Performance",
        rating: "4.7",
        matchScore: 88,
        tags: ["statement", "bold", "accessories"]
      },
      {
        id: 4,
        name: "Vintage Denim Jacket",
        description: "Classic denim jacket with vintage wash for timeless style",
        price: "79.00",
        category: "Jacket",
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        idol: "IU",
        event: "Concert",
        rating: "4.6",
        matchScore: 91,
        tags: ["vintage", "classic", "denim"]
      },
      {
        id: 5,
        name: "Oversized Blazer",
        description: "Professional yet stylish oversized blazer",
        price: "125.00",
        category: "Jacket",
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        idol: "BLACKPINK Lisa",
        event: "Red Carpet",
        rating: "4.7",
        matchScore: 89,
        tags: ["oversized", "professional", "stylish"]
      },
      {
        id: 6,
        name: "Mini Crossbody Bag",
        description: "Compact crossbody bag perfect for everyday use",
        price: "95.00",
        category: "Bag",
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        idol: "TWICE Nayeon",
        event: "Airport Fashion",
        rating: "4.5",
        matchScore: 87,
        tags: ["mini", "crossbody", "everyday"]
      },
      {
        id: 7,
        name: "Pleated Mini Dress",
        description: "Cute pleated mini dress for special occasions",
        price: "89.00",
        category: "Dress",
        imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        idol: "IU",
        event: "Music Video",
        rating: "4.8",
        matchScore: 93,
        tags: ["pleated", "mini", "cute"]
      },
      {
        id: 8,
        name: "Layered Necklace",
        description: "Delicate layered necklace for subtle elegance",
        price: "45.00",
        category: "Jewelry",
        imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        idol: "Red Velvet Irene",
        event: "Performance",
        rating: "4.6",
        matchScore: 85,
        tags: ["layered", "delicate", "elegant"]
      }
    ];

    sampleProducts.forEach(product => {
      const { id, ...productData } = product;
      const fullProduct: Product = { ...productData, id, createdAt: new Date() };
      this.products.set(id, fullProduct);
      this.currentProductId = Math.max(this.currentProductId, id + 1);
    });

    // Seed sample outfits
    const sampleOutfits: (InsertOutfit & { id: number })[] = [
      {
        id: 1,
        name: "BLACKPINK Performance Look",
        description: "Complete performance look featuring designer pieces and statement accessories",
        idol: "BLACKPINK",
        event: "How You Like That MV",
        imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400",
        itemCount: 6,
        totalPrice: "420.00",
        status: "live",
        productIds: [1, 3, 5]
      },
      {
        id: 2,
        name: "BTS Casual Street Style",
        description: "Effortless street style with layered pieces and comfortable sneakers",
        idol: "BTS",
        event: "Airport Fashion",
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400",
        itemCount: 4,
        totalPrice: "285.00",
        status: "trending",
        productIds: [2, 4]
      },
      {
        id: 3,
        name: "TWICE Cute Fashion",
        description: "Playful and colorful look with mix-and-match patterns and accessories",
        idol: "TWICE",
        event: "OOH-AHH MV",
        imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400",
        itemCount: 5,
        totalPrice: "195.00",
        status: "popular",
        productIds: [6, 7, 8]
      }
    ];

    sampleOutfits.forEach(outfit => {
      const { id, ...outfitData } = outfit;
      const fullOutfit: Outfit = { ...outfitData, id, createdAt: new Date() };
      this.outfits.set(id, fullOutfit);
      this.currentOutfitId = Math.max(this.currentOutfitId, id + 1);
    });
  }

  async getProducts(filters?: { category?: string; idol?: string; event?: string; minPrice?: number; maxPrice?: number }): Promise<Product[]> {
    let products = Array.from(this.products.values());
    
    if (filters) {
      if (filters.category) {
        products = products.filter(p => p.category.toLowerCase().includes(filters.category!.toLowerCase()));
      }
      if (filters.idol) {
        products = products.filter(p => p.idol.toLowerCase().includes(filters.idol!.toLowerCase()));
      }
      if (filters.event) {
        products = products.filter(p => p.event.toLowerCase().includes(filters.event!.toLowerCase()));
      }
      if (filters.minPrice !== undefined) {
        products = products.filter(p => parseFloat(p.price) >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        products = products.filter(p => parseFloat(p.price) <= filters.maxPrice!);
      }
    }
    
    return products;
  }

  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = this.currentProductId++;
    const newProduct: Product = { ...product, id, createdAt: new Date() };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async getOutfits(): Promise<Outfit[]> {
    return Array.from(this.outfits.values());
  }

  async getOutfit(id: number): Promise<Outfit | undefined> {
    return this.outfits.get(id);
  }

  async createOutfit(outfit: InsertOutfit): Promise<Outfit> {
    const id = this.currentOutfitId++;
    const newOutfit: Outfit = { ...outfit, id, createdAt: new Date() };
    this.outfits.set(id, newOutfit);
    return newOutfit;
  }

  async getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]> {
    const items = Array.from(this.cartItems.values())
      .filter(item => item.sessionId === sessionId);
    
    return items.map(item => ({
      ...item,
      product: this.products.get(item.productId)!
    })).filter(item => item.product);
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existing = Array.from(this.cartItems.values())
      .find(cartItem => cartItem.productId === item.productId && cartItem.sessionId === item.sessionId);
    
    if (existing) {
      existing.quantity = (existing.quantity || 0) + (item.quantity || 1);
      return existing;
    }
    
    const id = this.currentCartId++;
    const newItem: CartItem = { ...item, id, createdAt: new Date() };
    this.cartItems.set(id, newItem);
    return newItem;
  }

  async updateCartItem(id: number, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: number): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<void> {
    const toDelete = Array.from(this.cartItems.entries())
      .filter(([, item]) => item.sessionId === sessionId)
      .map(([id]) => id);
    
    toDelete.forEach(id => this.cartItems.delete(id));
  }

  async getWishlistItems(sessionId: string): Promise<(WishlistItem & { product: Product })[]> {
    const items = Array.from(this.wishlistItems.values())
      .filter(item => item.sessionId === sessionId);
    
    return items.map(item => ({
      ...item,
      product: this.products.get(item.productId)!
    })).filter(item => item.product);
  }

  async addToWishlist(item: InsertWishlistItem): Promise<WishlistItem> {
    // Check if item already exists in wishlist
    const existing = Array.from(this.wishlistItems.values())
      .find(wishlistItem => wishlistItem.productId === item.productId && wishlistItem.sessionId === item.sessionId);
    
    if (existing) {
      return existing;
    }
    
    const id = this.currentWishlistId++;
    const newItem: WishlistItem = { ...item, id, createdAt: new Date() };
    this.wishlistItems.set(id, newItem);
    return newItem;
  }

  async removeFromWishlist(productId: number, sessionId: string): Promise<boolean> {
    const item = Array.from(this.wishlistItems.entries())
      .find(([, item]) => item.productId === productId && item.sessionId === sessionId);
    
    if (item) {
      return this.wishlistItems.delete(item[0]);
    }
    return false;
  }

  async getRecommendations(sessionId?: string): Promise<Product[]> {
    // Simple AI recommendation algorithm based on high match scores and ratings
    const products = Array.from(this.products.values())
      .sort((a, b) => {
        const aScore = (a.matchScore || 0) * parseFloat(a.rating || "0");
        const bScore = (b.matchScore || 0) * parseFloat(b.rating || "0");
        return bScore - aScore;
      })
      .slice(0, 4);
    
    return products;
  }
}

export const storage = new MemStorage();
