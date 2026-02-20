const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

class ApiClient {
  private getAuthToken(): string | null {
    return localStorage.getItem("micromarket_token");
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getAuthToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Request failed" }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async register(email: string, password: string, name: string) {
    return this.request<{ token: string; user: { id: string; email: string; name: string } }>(
      "/auth/register",
      {
        method: "POST",
        body: JSON.stringify({ email, password, name }),
      }
    );
  }

  async login(email: string, password: string) {
    return this.request<{ token: string; user: { id: string; email: string; name: string } }>(
      "/auth/login",
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }
    );
  }

  // Product endpoints
  async getProducts(page = 1, limit = 10, search = "") {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(search && { search }),
    });
    return this.request<{
      products: Array<{
        id: string;
        title: string;
        price: number;
        description: string;
        image: string;
      }>;
      pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
      };
    }>(`/products?${params}`);
  }

  async getProduct(id: string) {
    return this.request<{
      id: string;
      title: string;
      price: number;
      description: string;
      image: string;
    }>(`/products/${id}`);
  }

  // Favorite endpoints
  async getFavorites() {
    return this.request<{
      favorites: Array<{
        id: string;
        title: string;
        price: number;
        description: string;
        image: string;
      }>;
    }>("/favorites");
  }

  async addFavorite(productId: string) {
    return this.request<{ message: string }>("/favorites", {
      method: "POST",
      body: JSON.stringify({ productId }),
    });
  }

  async removeFavorite(productId: string) {
    return this.request<{ message: string }>(`/favorites/${productId}`, {
      method: "DELETE",
    });
  }

  async checkFavorite(productId: string) {
    return this.request<{ isFavorited: boolean }>(`/favorites/check/${productId}`);
  }

  // Cart endpoints (require auth)
  async getCart() {
    return this.request<{
      cart: Array<{
        id: string;
        title: string;
        price: number;
        description: string;
        image: string;
        quantity: number;
      }>;
    }>("/cart");
  }

  async addToCart(productId: string) {
    return this.request<{ message: string }>("/cart", {
      method: "POST",
      body: JSON.stringify({ productId }),
    });
  }

  async removeFromCart(productId: string) {
    return this.request<{ message: string }>(`/cart/${productId}`, {
      method: "DELETE",
    });
  }
}

export const api = new ApiClient();
