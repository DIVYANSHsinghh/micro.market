import { db } from "./db";
import { users, products, favorites, cart, type InsertUser, type InsertProduct } from "../shared/schema";
import { eq, and, or, like, desc } from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "micromarket_jwt_secret_key_2024";

export interface IStorage {
  // User operations
  getUserById(id: string): typeof users.$inferSelect | undefined;
  getUserByEmail(email: string): typeof users.$inferSelect | undefined;
  createUser(user: InsertUser): typeof users.$inferSelect;
  
  // Product operations
  getProductById(id: string): typeof products.$inferSelect | undefined;
  getAllProducts(page?: number, limit?: number, search?: string): {
    products: typeof products.$inferSelect[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  createProduct(product: InsertProduct): typeof products.$inferSelect;
  updateProduct(id: string, product: Partial<InsertProduct>): typeof products.$inferSelect | undefined;
  deleteProduct(id: string): boolean;
  
  // Favorite operations
  getFavoritesByUserId(userId: string): typeof products.$inferSelect[];
  addFavorite(userId: string, productId: string): boolean;
  removeFavorite(userId: string, productId: string): boolean;
  isFavorite(userId: string, productId: string): boolean;

  // Cart operations
  getCartByUserId(userId: string): Array<typeof products.$inferSelect & { quantity: number }>;
  addToCart(userId: string, productId: string, quantity?: number): boolean;
  removeFromCart(userId: string, productId: string): boolean;
}

export class DatabaseStorage implements IStorage {
  // User operations
  getUserById(id: string) {
    const result = db.select().from(users).where(eq(users.id, id)).limit(1).all();
    return result[0];
  }

  getUserByEmail(email: string) {
    const result = db.select().from(users).where(eq(users.email, email)).limit(1).all();
    return result[0];
  }

  createUser(userData: InsertUser) {
    const hashedPassword = bcrypt.hashSync(userData.password, 10);
    const now = new Date();
    
    const result = db.insert(users).values({
      ...userData,
      password: hashedPassword,
      createdAt: now,
      updatedAt: now,
    }).returning().all();
    
    return result[0];
  }

  // Product operations
  getProductById(id: string) {
    const result = db.select().from(products).where(eq(products.id, id)).limit(1).all();
    return result[0];
  }

  getAllProducts(page = 1, limit = 10, search = "") {
    const offset = (page - 1) * limit;
    
    let allProducts;
    if (search) {
      const searchLower = `%${search.toLowerCase()}%`;
      allProducts = db.select().from(products)
        .where(
          or(
            like(products.title, searchLower),
            like(products.description, searchLower)
          )
        )
        .orderBy(desc(products.createdAt))
        .all();
    } else {
      allProducts = db.select().from(products)
        .orderBy(desc(products.createdAt))
        .all();
    }
    
    const total = allProducts.length;
    const paginatedProducts = allProducts.slice(offset, offset + limit);
    
    return {
      products: paginatedProducts,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  createProduct(productData: InsertProduct) {
    const now = new Date();
    const result = db.insert(products).values({
      ...productData,
      createdAt: now,
      updatedAt: now,
    }).returning().all();
    
    return result[0];
  }

  updateProduct(id: string, productData: Partial<InsertProduct>) {
    const now = new Date();
    const result = db.update(products)
      .set({ ...productData, updatedAt: now })
      .where(eq(products.id, id))
      .returning().all();
    
    return result[0];
  }

  deleteProduct(id: string) {
    const result = db.delete(products).where(eq(products.id, id));
    return result.changes > 0;
  }

  // Favorite operations
  getFavoritesByUserId(userId: string) {
    const result = db
      .select({
        id: products.id,
        title: products.title,
        price: products.price,
        description: products.description,
        image: products.image,
        createdAt: products.createdAt,
        updatedAt: products.updatedAt,
      })
      .from(favorites)
      .innerJoin(products, eq(favorites.productId, products.id))
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt))
      .all();
    
    return result;
  }

  addFavorite(userId: string, productId: string) {
    try {
      db.insert(favorites).values({
        userId,
        productId,
        createdAt: new Date(),
      }).run();
      return true;
    } catch (error: any) {
      // Unique constraint violation means already favorited
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        return false;
      }
      throw error;
    }
  }

  removeFavorite(userId: string, productId: string) {
    const result = db
      .delete(favorites)
      .where(and(
        eq(favorites.userId, userId),
        eq(favorites.productId, productId)
      ))
      .run();
    
    return result.changes > 0;
  }

  isFavorite(userId: string, productId: string) {
    const result = db
      .select()
      .from(favorites)
      .where(and(
        eq(favorites.userId, userId),
        eq(favorites.productId, productId)
      ))
      .limit(1)
      .all();
    
    return result.length > 0;
  }

  // Cart operations
  getCartByUserId(userId: string) {
    const result = db
      .select({
        id: products.id,
        title: products.title,
        price: products.price,
        description: products.description,
        image: products.image,
        createdAt: products.createdAt,
        updatedAt: products.updatedAt,
        quantity: cart.quantity,
      })
      .from(cart)
      .innerJoin(products, eq(cart.productId, products.id))
      .where(eq(cart.userId, userId))
      .orderBy(desc(cart.createdAt))
      .all();
    return result;
  }

  addToCart(userId: string, productId: string, quantity = 1) {
    try {
      db.insert(cart).values({
        userId,
        productId,
        quantity,
        createdAt: new Date(),
      }).run();
      return true;
    } catch (error: any) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        // Already in cart; could update quantity here if desired
        return false;
      }
      throw error;
    }
  }

  removeFromCart(userId: string, productId: string) {
    const result = db
      .delete(cart)
      .where(and(eq(cart.userId, userId), eq(cart.productId, productId)))
      .run();
    return result.changes > 0;
  }
}

// Auth helper functions
export function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): { userId: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string };
  } catch {
    return null;
  }
}

export const storage = new DatabaseStorage();
