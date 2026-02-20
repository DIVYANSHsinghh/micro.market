import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage, generateToken, verifyToken } from "./storage";
import { insertUserSchema, insertProductSchema } from "../shared/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

// Extend Express Request to include userId
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

// Auth middleware
function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided, authorization denied" });
  }

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  
  if (!decoded) {
    return res.status(401).json({ message: "Token is not valid" });
  }

  req.userId = decoded.userId;
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Initialize database
  const { initDatabase } = await import("./db");
  initDatabase();

  // ========== AUTH ROUTES ==========
  
  // POST /api/auth/register
  app.post("/api/auth/register", async (req, res) => {
    try {
      const validation = insertUserSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          message: "Validation failed",
          errors: validation.error.errors,
        });
      }

      const { email, password, name } = validation.data;

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }

      // Create user
      const user = storage.createUser({ email, password, name });

      // Generate token
      const token = generateToken(user.id);

      res.status(201).json({
        message: "User registered successfully",
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      });
    } catch (error: any) {
      console.error("Register error:", error);
      res.status(500).json({ message: "Server error during registration" });
    }
  });

  // POST /api/auth/login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      // Find user
      const user = storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Check password
      const isMatch = bcrypt.compareSync(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Generate token
      const token = generateToken(user.id);

      res.status(200).json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      });
    } catch (error: any) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Server error during login" });
    }
  });

  // ========== PRODUCT ROUTES ==========

  // GET /api/products - List products with search and pagination
  app.get("/api/products", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const search = (req.query.search as string) || "";

      const result = storage.getAllProducts(page, limit, search);

      res.status(200).json({
        products: result.products,
        pagination: {
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages,
          hasNext: result.page < result.totalPages,
          hasPrev: result.page > 1,
        },
      });
    } catch (error: any) {
      console.error("Get products error:", error);
      res.status(500).json({ message: "Server error fetching products" });
    }
  });

  // GET /api/products/:id - Get single product
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.status(200).json(product);
    } catch (error: any) {
      console.error("Get product error:", error);
      res.status(500).json({ message: "Server error fetching product" });
    }
  });

  // POST /api/products - Create product (protected)
  app.post("/api/products", authenticate, async (req, res) => {
    try {
      const validation = insertProductSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          message: "Validation failed",
          errors: validation.error.errors,
        });
      }

      const product = storage.createProduct(validation.data);

      res.status(201).json({
        message: "Product created successfully",
        product,
      });
    } catch (error: any) {
      console.error("Create product error:", error);
      res.status(500).json({ message: "Server error creating product" });
    }
  });

  // PUT /api/products/:id - Update product (protected)
  app.put("/api/products/:id", authenticate, async (req, res) => {
    try {
      const validation = insertProductSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          message: "Validation failed",
          errors: validation.error.errors,
        });
      }

      const product = storage.updateProduct(req.params.id, validation.data);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.status(200).json({
        message: "Product updated successfully",
        product,
      });
    } catch (error: any) {
      console.error("Update product error:", error);
      res.status(500).json({ message: "Server error updating product" });
    }
  });

  // DELETE /api/products/:id - Delete product (protected)
  app.delete("/api/products/:id", authenticate, async (req, res) => {
    try {
      const deleted = storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.status(200).json({ message: "Product deleted successfully" });
    } catch (error: any) {
      console.error("Delete product error:", error);
      res.status(500).json({ message: "Server error deleting product" });
    }
  });

  // ========== FAVORITES ROUTES ==========

  // GET /api/favorites - Get user's favorites (protected)
  app.get("/api/favorites", authenticate, async (req, res) => {
    try {
      const favoriteProducts = storage.getFavoritesByUserId(req.userId);
      res.status(200).json({ favorites: favoriteProducts });
    } catch (error: any) {
      console.error("Get favorites error:", error);
      res.status(500).json({ message: "Server error fetching favorites" });
    }
  });

  // POST /api/favorites - Add product to favorites (protected)
  app.post("/api/favorites", authenticate, async (req, res) => {
    try {
      const { productId } = req.body;

      if (!productId) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      // Check if product exists
      const product = storage.getProductById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      // Add to favorites
      const added = storage.addFavorite(req.userId, productId);
      if (!added) {
        return res.status(400).json({ message: "Product already in favorites" });
      }

      res.status(201).json({ message: "Product added to favorites" });
    } catch (error: any) {
      console.error("Add favorite error:", error);
      res.status(500).json({ message: "Server error adding favorite" });
    }
  });

  // DELETE /api/favorites/:productId - Remove product from favorites (protected)
  app.delete("/api/favorites/:productId", authenticate, async (req, res) => {
    try {
      const removed = storage.removeFavorite(req.userId, req.params.productId);
      if (!removed) {
        return res.status(404).json({ message: "Favorite not found" });
      }

      res.status(200).json({ message: "Product removed from favorites" });
    } catch (error: any) {
      console.error("Remove favorite error:", error);
      res.status(500).json({ message: "Server error removing favorite" });
    }
  });

  // GET /api/favorites/check/:productId - Check if product is favorited (protected)
  app.get("/api/favorites/check/:productId", authenticate, async (req, res) => {
    try {
      const isFavorited = storage.isFavorite(req.userId!, req.params.productId);
      res.status(200).json({ isFavorited });
    } catch (error: any) {
      console.error("Check favorite error:", error);
      res.status(500).json({ message: "Server error checking favorite" });
    }
  });

  // ========== CART ROUTES (all protected, user-specific) ==========

  // GET /api/cart - Get current user's cart
  app.get("/api/cart", authenticate, async (req, res) => {
    try {
      const items = storage.getCartByUserId(req.userId!);
      res.status(200).json({ cart: items });
    } catch (error: any) {
      console.error("Get cart error:", error);
      res.status(500).json({ message: "Server error fetching cart" });
    }
  });

  // POST /api/cart - Add product to cart
  app.post("/api/cart", authenticate, async (req, res) => {
    try {
      const { productId } = req.body;
      if (!productId) {
        return res.status(400).json({ message: "Product ID is required" });
      }
      const product = storage.getProductById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      const added = storage.addToCart(req.userId!, productId);
      if (!added) {
        return res.status(400).json({ message: "Product already in cart" });
      }
      res.status(201).json({ message: "Product added to cart" });
    } catch (error: any) {
      console.error("Add to cart error:", error);
      res.status(500).json({ message: "Server error adding to cart" });
    }
  });

  // DELETE /api/cart/:productId - Remove product from cart
  app.delete("/api/cart/:productId", authenticate, async (req, res) => {
    try {
      const removed = storage.removeFromCart(req.userId!, req.params.productId);
      if (!removed) {
        return res.status(404).json({ message: "Item not in cart" });
      }
      res.status(200).json({ message: "Product removed from cart" });
    } catch (error: any) {
      console.error("Remove from cart error:", error);
      res.status(500).json({ message: "Server error removing from cart" });
    }
  });

  return httpServer;
}
