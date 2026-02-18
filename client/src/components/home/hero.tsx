import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/images/hero-bg.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div 
            className="flex flex-col justify-center space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground font-medium">
                New Arrivals Summer 2026
              </div>
              <h1 className="text-4xl font-display font-bold tracking-tight sm:text-6xl xl:text-7xl">
                Curated goods for the <span className="text-primary/70 italic">modern</span> life.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl leading-relaxed">
                Discover a collection of unique, high-quality items designed to elevate your daily routine. From tech to home decor, we have something for everyone.
              </p>
            </div>
            <div className="flex flex-col gap-3 min-[400px]:flex-row">
              <Link href="/marketplace">
                <Button size="lg" className="px-8 h-12 text-base">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="px-8 h-12 text-base">
                  Our Story
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold">1,000+</span> Happy Customers
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative lg:ml-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-square w-full max-w-[600px] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={heroBg}
                alt="Hero Collection"
                className="object-cover w-full h-full"
              />
              
              {/* Floating Cards (Creative UI Element) */}
              <motion.div 
                className="absolute top-10 right-10 p-4 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-white/50 max-w-[180px]"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white font-bold">
                    Mk
                  </div>
                  <div>
                    <p className="text-xs font-bold">Mechanical Keyboards</p>
                    <p className="text-[10px] text-muted-foreground">Trending Now</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute bottom-20 left-10 p-4 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-white/50 max-w-[200px]"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-green-600">In Stock</span>
                  <span className="text-xs font-bold">$299.99</span>
                </div>
                <p className="text-xs font-medium">Premium Noise Cancelling Headphones</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-secondary/50 to-transparent pointer-events-none" />
    </section>
  );
}
