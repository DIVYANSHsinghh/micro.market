import { motion } from "framer-motion";
import { Link } from "wouter";
import { Product } from "@/lib/mock-data";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMarketplace } from "@/lib/marketplace-context";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { favorites, toggleFavorite } = useMarketplace();
  const isFavorite = favorites.includes(product.id);
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast({
      title: "Added to Cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <Link href={`/product/${product.id}`}>
      <motion.div 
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
          
          {/* Quick Add Overlay - Visible on Hover (Desktop) / Always hidden on mobile for simplicity */}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-end">
            <Button 
              size="sm" 
              className="rounded-full bg-white text-black hover:bg-white/90 font-medium"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <div className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">
            {product.category}
          </div>
          <h3 className="font-display font-semibold text-lg leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <div className="mt-auto flex items-center justify-between">
            <span className="font-sans font-bold text-lg">
              ${product.price.toFixed(2)}
            </span>
            <div className="flex items-center gap-1 text-sm text-yellow-500">
              <span>★</span>
              <span className="text-muted-foreground text-xs font-medium">{product.rating}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
