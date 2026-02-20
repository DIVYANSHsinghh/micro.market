import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMarketplace } from "@/lib/marketplace-context";
import { useAuth } from "@/lib/auth-context";
import { useLoginRequired } from "@/lib/LoginRequiredContext";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { favorites, toggleFavorite, addToCart } = useMarketplace();
  const { showLoginRequired } = useLoginRequired();
  const isFavorite = favorites.includes(product.id);

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (user) {
      setLocation(`/product/${product.id}`);
    } else {
      showLoginRequired("Log in or sign up to view product details.", `/product/${product.id}`);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showLoginRequired("Log in or sign up to add items to your cart.");
      return;
    }
    addToCart(product.id);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showLoginRequired("Log in or sign up to save favorites.");
      return;
    }
    toggleFavorite(product.id);
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick(e as any)}
      className="group relative bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -5 }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-secondary relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 z-10">
          <Button
            variant="secondary"
            size="icon"
            className={`rounded-full shadow-sm bg-white/90 backdrop-blur-sm hover:bg-white transition-colors ${
              isFavorite ? "text-red-500" : "text-muted-foreground"
            }`}
            onClick={handleFavorite}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
          </Button>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-end">
          <Button
            size="sm"
            className="rounded-full bg-white text-black hover:bg-white/90 font-medium"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Add to cart
          </Button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-display font-semibold text-lg leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {product.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-auto">
          <span className="font-sans font-bold text-lg">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
