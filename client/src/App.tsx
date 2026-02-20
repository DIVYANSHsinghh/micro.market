import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/home/hero";
import { MarketplaceGrid } from "@/components/marketplace/marketplace-grid";
import { AuthForms } from "@/components/auth/auth-forms";
import { Switch, Route, Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { useAuth, AuthProvider } from "@/lib/auth-context";
import { useMarketplace, MarketplaceProvider } from "@/lib/marketplace-context";
import { LoginRequiredProvider } from "@/lib/LoginRequiredContext";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2, Heart, ShoppingCart } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { api } from "@/lib/api";

function Home() {
  const { products } = useMarketplace();
  // Show first 3 products as featured
  const featured = products.slice(0, 3);
  
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Featured Collection</h2>
            <p className="text-muted-foreground">Hand-picked items just for you.</p>
          </div>
          <Link href="/marketplace">
            <Button variant="ghost">View All</Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold mb-6">Join the Community</h2>
          <p className="max-w-2xl mx-auto mb-8 text-primary-foreground/80 text-lg">
            Sign up today to get exclusive access to new drops, special discounts, and a curated shopping experience.
          </p>
          <Link href="/auth?mode=register">
            <Button size="lg" variant="secondary" className="px-8">
              Get Started for Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function Marketplace() {
  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-4xl font-display font-bold mb-4">Marketplace</h1>
          <p className="text-muted-foreground max-w-2xl">
            Browse our extensive collection of high-quality products. Filter by category, price, or rating to find exactly what you're looking for.
          </p>
        </div>
        <MarketplaceGrid />
      </div>
    </div>
  );
}

function ProductDetail({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const { toggleFavorite, favorites } = useMarketplace();
  const [, setLocation] = useLocation();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await api.getProduct(params.id);
        setProduct(data);
      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [params.id]);

  const isFavorite = product ? favorites.includes(product.id) : false;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Product not found</div>;
  }

  // Guest: must log in to view product details
  if (!user) {
    const returnTo = `/product/${params.id}`;
    return (
      <div className="min-h-screen bg-background pt-8 pb-20 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md border rounded-2xl p-8 bg-card shadow-sm">
          <h2 className="text-xl font-display font-bold mb-2">Login required</h2>
          <p className="text-muted-foreground mb-6">
            Log in or sign up to view product details, add to cart, or save favorites.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => setLocation(`/auth?returnTo=${encodeURIComponent(returnTo)}`)}>
              Log in
            </Button>
            <Button onClick={() => setLocation(`/auth?mode=register&returnTo=${encodeURIComponent(returnTo)}`)}>
              Sign up
            </Button>
          </div>
          <Link href="/marketplace">
            <a className="block mt-6 text-sm text-muted-foreground hover:text-primary">← Back to Marketplace</a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container mx-auto px-4">
        <Link href="/marketplace">
          <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Marketplace
          </Button>
        </Link>
        
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <div className="rounded-2xl overflow-hidden bg-secondary shadow-inner aspect-[4/3]">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          </div>
          
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-sans font-bold">${product.price.toFixed(2)}</span>
            </div>
            
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              {product.description}
            </p>
            
            <div className="flex gap-4">
              <Button size="lg" className="flex-1 h-14 text-lg">
                Add to Cart
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className={`h-14 w-14 p-0 ${isFavorite ? "border-red-500 text-red-500 bg-red-50" : ""}`}
                onClick={() => toggleFavorite(product.id)}
              >
                <div className="sr-only">Toggle Favorite</div>
                <Heart className={`w-6 h-6 ${isFavorite ? "fill-current" : ""}`} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-secondary/30 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[100px]" />
      
      <div className="w-full relative z-10">
        <div className="text-center mb-8">
          <Link href="/">
            <a className="font-display font-bold text-3xl tracking-tight">MicroMarket</a>
          </Link>
        </div>
        <AuthForms />
      </div>
    </div>
  );
}

function FavoritesPage() {
  const { user } = useAuth();
  const { favorites } = useMarketplace();
  const [, setLocation] = useLocation();
  const [favoriteProducts, setFavoriteProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(!!user);

  useEffect(() => {
    if (!user) {
      setFavoriteProducts([]);
      setLoading(false);
      return;
    }
    const load = async () => {
      try {
        const res = await api.getFavorites();
        setFavoriteProducts(res.favorites);
      } catch {
        setFavoriteProducts([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-background pt-8 pb-20 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md border rounded-2xl p-8 bg-card shadow-sm">
          <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-display font-bold mb-2">Your Favorites</h2>
          <p className="text-muted-foreground mb-6">Log in to see your saved items. Each user has their own list.</p>
          <Button onClick={() => setLocation("/auth")}>Log in</Button>
          <Link href="/marketplace">
            <a className="block mt-4 text-sm text-muted-foreground hover:text-primary">← Browse Marketplace</a>
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-display font-bold mb-8">Your Favorites</h1>
        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-border rounded-xl">
            <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-medium text-muted-foreground">No favorites yet</h3>
            <p className="text-muted-foreground/80 mb-6">Start exploring to save items you love.</p>
            <Link href="/marketplace">
              <Button>Browse Marketplace</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function CartPage() {
  const { user } = useAuth();
  const { cartItems, removeFromCart } = useMarketplace();
  const [, setLocation] = useLocation();

  if (!user) {
    return (
      <div className="min-h-screen bg-background pt-8 pb-20 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md border rounded-2xl p-8 bg-card shadow-sm">
          <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-display font-bold mb-2">Your Cart</h2>
          <p className="text-muted-foreground mb-6">Log in to see your cart. Cart items are saved per account.</p>
          <Button onClick={() => setLocation("/auth")}>Log in</Button>
          <Link href="/marketplace">
            <a className="block mt-4 text-sm text-muted-foreground hover:text-primary">← Browse Marketplace</a>
          </Link>
        </div>
      </div>
    );
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-display font-bold mb-8">Your Cart</h1>
        {cartItems.length > 0 ? (
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 border rounded-xl bg-card items-center"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">Qty: {item.quantity}</p>
                  <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </Button>
              </div>
            ))}
            <div className="border-t pt-4 text-right">
              <p className="text-lg font-bold">Total: ${total.toFixed(2)}</p>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-border rounded-xl">
            <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-medium text-muted-foreground">Your cart is empty</h3>
            <p className="text-muted-foreground/80 mb-6">Add items from the marketplace.</p>
            <Link href="/marketplace">
              <Button>Browse Marketplace</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function AppContent() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/marketplace" component={Marketplace} />
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/auth" component={AuthPage} />
        <Route path="/favorites" component={FavoritesPage} />
        <Route path="/cart" component={CartPage} />
        <Route>
          <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-2xl font-bold">404 - Not Found</h1>
          </div>
        </Route>
      </Switch>
      <footer className="py-8 border-t bg-secondary/20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 MicroMarket Inc. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MarketplaceProvider>
        <LoginRequiredProvider>
          <AppContent />
          <Toaster />
        </LoginRequiredProvider>
      </MarketplaceProvider>
    </AuthProvider>
  );
}
