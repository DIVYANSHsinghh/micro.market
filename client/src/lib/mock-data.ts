import { z } from "zod";
import product1 from "../assets/images/product-1.jpg";
import product2 from "../assets/images/product-2.jpg";
import product3 from "../assets/images/product-3.jpg";
import product4 from "../assets/images/product-4.jpg";
import product5 from "../assets/images/product-5.jpg";
import product6 from "../assets/images/product-6.jpg";

export const UserSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.string().email(),
  password: z.string(),
  avatar: z.string().optional(),
});

export type User = z.infer<typeof UserSchema>;

export const ProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.number(),
  description: z.string(),
  image: z.string(),
  category: z.string(),
  rating: z.number(),
});

export type Product = z.infer<typeof ProductSchema>;

export const MOCK_USERS: User[] = [
  {
    id: "1",
    username: "demo_user",
    email: "demo@example.com",
    password: "password123", // In a real app, this would be hashed
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
  },
  {
    id: "2",
    username: "jane_doe",
    email: "jane@example.com",
    password: "password123",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Premium Noise-Cancelling Headphones",
    price: 299.99,
    description: "Experience silence and superior sound quality with our premium headphones. Features active noise cancellation, 30-hour battery life, and plush memory foam ear cushions for all-day comfort.",
    image: product1,
    category: "Audio",
    rating: 4.8,
  },
  {
    id: "2",
    title: "Mechanical Tactile Keyboard",
    price: 149.50,
    description: "Elevate your typing experience with this custom mechanical keyboard. Features hot-swappable switches, PBT keycaps, and customizable RGB backlighting in a compact 65% layout.",
    image: product2,
    category: "Electronics",
    rating: 4.9,
  },
  {
    id: "3",
    title: "Smart Fitness Watch",
    price: 199.00,
    description: "Track your health and fitness goals with precision. Monitors heart rate, sleep quality, and workouts. Water-resistant up to 50m with a sleek, modern design compatible with all straps.",
    image: product3,
    category: "Wearables",
    rating: 4.6,
  },
  {
    id: "4",
    title: "Artisan Pour-Over Coffee Maker",
    price: 85.00,
    description: "Brew the perfect cup of coffee every morning. Made from borosilicate glass with a polished wood collar, this pour-over maker combines aesthetic beauty with functional excellence.",
    image: product4,
    category: "Home",
    rating: 4.7,
  },
  {
    id: "5",
    title: "Minimalist LED Desk Lamp",
    price: 65.00,
    description: "Brighten your workspace with this sleek LED lamp. Features adjustable brightness and color temperature, wireless charging base, and a flexible arm for precise lighting control.",
    image: product5,
    category: "Home",
    rating: 4.5,
  },
  {
    id: "6",
    title: "Urban Commuter Backpack",
    price: 110.00,
    description: "Designed for the modern city dweller. Water-resistant fabric, padded laptop sleeve (up to 16 inches), and hidden anti-theft pockets make this the ultimate everyday carry.",
    image: product6,
    category: "Accessories",
    rating: 4.8,
  },
  {
    id: "7",
    title: "Ceramic Planter Set",
    price: 45.00,
    description: "Add a touch of nature to your home with these handcrafted ceramic planters. Set of 3 in varying sizes, perfect for succulents and small house plants.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800",
    category: "Home",
    rating: 4.9,
  },
  {
    id: "8",
    title: "Wireless Charging Pad",
    price: 35.00,
    description: "Fast wireless charging for all your devices. Compatible with iPhone and Android. Features a non-slip surface and subtle LED indicator that won't disturb your sleep.",
    image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&q=80&w=800",
    category: "Electronics",
    rating: 4.4,
  },
  {
    id: "9",
    title: "Analog Film Camera",
    price: 450.00,
    description: "Capture moments with authentic grain and soul. A restored classic 35mm film camera, perfect for enthusiasts looking to explore the art of analog photography.",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800",
    category: "Photography",
    rating: 4.9,
  },
  {
    id: "10",
    title: "Portable Bluetooth Speaker",
    price: 89.99,
    description: "Big sound in a small package. Waterproof, dustproof, and drop-proof. 12-hour battery life makes it the perfect companion for adventures.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800",
    category: "Audio",
    rating: 4.6,
  },
];
