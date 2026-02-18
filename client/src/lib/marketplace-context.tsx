import { createContext, useContext, useState, ReactNode, useEffect, useMemo } from "react";
import { Product, MOCK_PRODUCTS } from "./mock-data";
import { useToast } from "@/hooks/use-toast";

interface MarketplaceContextType {
  products: Product[];
  isLoading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  ITEMS_PER_PAGE: number;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();
  
  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    // Load favorites from local storage
    const storedFavs = localStorage.getItem("micromarket_favorites");
    if (storedFavs) {
      setFavorites(JSON.parse(storedFavs));
    }
    
    // Simulate loading products
    const loadProducts = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      setProducts(MOCK_PRODUCTS);
      setIsLoading(false);
    };
    
    loadProducts();
  }, []);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const newFavs = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      
      localStorage.setItem("micromarket_favorites", JSON.stringify(newFavs));
      
      if (!prev.includes(productId)) {
        toast({
          title: "Added to Favorites",
          description: "This item has been saved to your collection.",
        });
      }
      
      return newFavs;
    });
  };

  // Filter and pagination logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  return (
    <MarketplaceContext.Provider
      value={{
        products: filteredProducts, // Provide the filtered list, but pagination happens in the UI usually, or we can slice here. 
        // Let's slice here to simulate paginated API
        isLoading,
        searchQuery,
        setSearchQuery,
        favorites,
        toggleFavorite,
        currentPage,
        setCurrentPage,
        totalPages,
        ITEMS_PER_PAGE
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
