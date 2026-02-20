import { createContext, useContext, useState, ReactNode, useEffect, useMemo } from "react";
import { api } from "./api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "./auth-context";

interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface MarketplaceContextType {
  products: Product[];
  isLoading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  favorites: string[];
  toggleFavorite: (productId: string) => Promise<void>;
  cartItems: CartItem[];
  addToCart: (productId: string) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  ITEMS_PER_PAGE: number;
  refreshProducts: () => Promise<void>;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { user } = useAuth();
  const { toast } = useToast();
  
  const ITEMS_PER_PAGE = 6;

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const response = await api.getProducts(currentPage, ITEMS_PER_PAGE, searchQuery);
      setProducts(response.products);
      setTotalPages(response.pagination.totalPages);
    } catch (error) {
      console.error("Error loading products:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load products",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadFavorites = async () => {
    if (!user) {
      setFavorites([]);
      return;
    }

    try {
      const response = await api.getFavorites();
      setFavorites(response.favorites.map((p: Product) => p.id));
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [currentPage, searchQuery]);

  const loadCart = async () => {
    if (!user) {
      setCartItems([]);
      return;
    }
    try {
      const response = await api.getCart();
      setCartItems(response.cart);
    } catch (error) {
      console.error("Error loading cart:", error);
    }
  };

  useEffect(() => {
    if (user) {
      loadFavorites();
      loadCart();
    } else {
      setFavorites([]);
      setCartItems([]);
    }
  }, [user]);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const toggleFavorite = async (productId: string) => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Login Required",
        description: "Please login to add favorites",
      });
      return;
    }

    try {
      const isFavorited = favorites.includes(productId);
      
      if (isFavorited) {
        await api.removeFavorite(productId);
        setFavorites((prev) => prev.filter((id) => id !== productId));
        toast({
          title: "Removed from Favorites",
          description: "This item has been removed from your collection.",
        });
      } else {
        await api.addFavorite(productId);
        setFavorites((prev) => [...prev, productId]);
        toast({
          title: "Added to Favorites",
          description: "This item has been saved to your collection.",
        });
      }
    } catch (error: any) {
      console.error("Error toggling favorite:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to update favorite",
      });
    }
  };

  const addToCart = async (productId: string) => {
    if (!user) return;
    try {
      await api.addToCart(productId);
      await loadCart();
      toast({
        title: "Added to cart",
        description: "Item has been added to your cart.",
      });
    } catch (error: any) {
      if (error.message?.includes("already in cart")) {
        toast({ title: "Already in cart", description: "This item is already in your cart." });
      } else {
        toast({ variant: "destructive", title: "Error", description: error.message });
      }
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!user) return;
    try {
      await api.removeFromCart(productId);
      setCartItems((prev) => prev.filter((p) => p.id !== productId));
      toast({ title: "Removed", description: "Item removed from cart." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  };

  const refreshProducts = async () => {
    await loadProducts();
  };

  return (
    <MarketplaceContext.Provider
      value={{
        products,
        isLoading,
        searchQuery,
        setSearchQuery,
        favorites,
        toggleFavorite,
        cartItems,
        addToCart,
        removeFromCart,
        currentPage,
        setCurrentPage,
        totalPages,
        ITEMS_PER_PAGE,
        refreshProducts,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error("useMarketplace must be used within a MarketplaceProvider");
  }
  return context;
}
