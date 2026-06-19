// ============================================================
// SHOPNEXT — API Layer (Fake Store API)
// ============================================================

import { Product, User, Order, Review, CartItem } from "@/types";

const BASE_URL = "https://fakestoreapi.com";

// ------------------------------------------------------------
// Generic fetch wrapper with error handling
// ------------------------------------------------------------

async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit,
  cache?: RequestCache,
  revalidate?: number
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;

  const fetchOptions: RequestInit = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  };

  if (revalidate !== undefined) {
    fetchOptions.next = { revalidate } as NextFetchRequestConfig;
  } else if (cache) {
    fetchOptions.cache = cache;
  }

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const errorText = await response.text();
    throw new APIError(
      `API Error: ${response.status} ${response.statusText} — ${errorText}`,
      response.status
    );
  }

  return response.json() as Promise<T>;
}

// Custom error class
export class APIError extends Error {
  constructor(message: string, public statusCode: number) {
    super(message);
    this.name = "APIError";
  }
}

// NextFetchRequestConfig type for Next.js App Router
interface NextFetchRequestConfig {
  revalidate?: number | false;
  tags?: string[];
}

// Augment RequestInit to support Next.js `next` property
declare module "undici-types" {}

// ------------------------------------------------------------
// Products API
// ------------------------------------------------------------

export const productsAPI = {
  /**
   * Get all products — used for SSG home page
   * Cached at build time and revalidated every 10 minutes
   */
  getAll: async (limit?: number): Promise<Product[]> => {
    const endpoint = limit ? `/products?limit=${limit}` : "/products";
    return fetchAPI<Product[]>(endpoint, undefined, undefined, 600);
  },

  /**
   * Get a single product by ID — used for SSG + ISR product detail page
   * Revalidated every 60 seconds (ISR)
   */
  getById: async (id: number): Promise<Product> => {
    return fetchAPI<Product>(`/products/${id}`, undefined, undefined, 60);
  },

  /**
   * Get all products for SSR — fresh on every request
   * Used for product listing page with real-time filters
   */
  getAllSSR: async (): Promise<Product[]> => {
    return fetchAPI<Product[]>("/products", undefined, "no-store");
  },

  /**
   * Get products by category — SSR
   */
  getByCategory: async (category: string): Promise<Product[]> => {
    return fetchAPI<Product[]>(
      `/products/category/${encodeURIComponent(category)}`,
      undefined,
      "no-store"
    );
  },

  /**
   * Get all product IDs for generateStaticParams
   */
  getAllIds: async (): Promise<number[]> => {
    const products = await fetchAPI<Product[]>("/products", undefined, "force-cache");
    return products.map((p) => p.id);
  },

  /**
   * Get featured products for home page (first 8)
   */
  getFeatured: async (): Promise<Product[]> => {
    return fetchAPI<Product[]>("/products?limit=8", undefined, undefined, 600);
  },

  /**
   * Get products for a category section on home page
   */
  getNewArrivals: async (): Promise<Product[]> => {
    return fetchAPI<Product[]>("/products?limit=4", undefined, undefined, 600);
  },

  /**
   * Search products client-side (Fake Store API doesn't support server search)
   */
  searchProducts: async (query: string): Promise<Product[]> => {
    const allProducts = await fetchAPI<Product[]>("/products", undefined, "force-cache");
    const q = query.toLowerCase().trim();
    return allProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  },

  /**
   * Get search suggestions based on titles
   */
  getSearchSuggestions: async (query: string): Promise<string[]> => {
    if (!query || query.length < 2) return [];
    const allProducts = await fetchAPI<Product[]>("/products", undefined, "force-cache");
    const q = query.toLowerCase();
    const suggestions = allProducts
      .filter((p) => p.title.toLowerCase().includes(q))
      .map((p) => p.title)
      .slice(0, 6);
    return suggestions;
  },

  /**
   * Get related products (same category, excluding current)
   */
  getRelated: async (productId: number, category: string): Promise<Product[]> => {
    const categoryProducts = await fetchAPI<Product[]>(
      `/products/category/${encodeURIComponent(category)}`,
      undefined,
      undefined,
      300
    );
    return categoryProducts.filter((p) => p.id !== productId).slice(0, 4);
  },
};

// ------------------------------------------------------------
// Categories API
// ------------------------------------------------------------

export const categoriesAPI = {
  /**
   * Get all categories — SSG, long cache
   */
  getAll: async (): Promise<string[]> => {
    return fetchAPI<string[]>("/products/categories", undefined, undefined, 3600);
  },
};

// ------------------------------------------------------------
// Users / Auth API
// ------------------------------------------------------------

export const usersAPI = {
  /**
   * Get all users (mock data)
   */
  getAll: async (): Promise<User[]> => {
    return fetchAPI<User[]>("/users");
  },

  /**
   * Get user by ID
   */
  getById: async (id: number): Promise<User> => {
    return fetchAPI<User>(`/users/${id}`);
  },

  /**
   * Login with username and password
   * Returns a mock JWT token
   */
  login: async (username: string, password: string): Promise<{ token: string }> => {
    return fetchAPI<{ token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
  },
};

// ------------------------------------------------------------
// Carts API
// ------------------------------------------------------------

export const cartsAPI = {
  /**
   * Get all carts
   */
  getAll: async () => {
    return fetchAPI("/carts");
  },

  /**
   * Get cart by user ID
   */
  getByUserId: async (userId: number) => {
    return fetchAPI(`/carts/user/${userId}`);
  },

  /**
   * Add a new cart
   */
  add: async (userId: number, products: { productId: number; quantity: number }[]) => {
    return fetchAPI("/carts", {
      method: "POST",
      body: JSON.stringify({
        userId,
        date: new Date().toISOString(),
        products,
      }),
    });
  },
};

// ------------------------------------------------------------
// Reviews API (Mock — localStorage based)
// ------------------------------------------------------------

const REVIEWS_STORAGE_KEY = "shopnext_reviews";

export const reviewsAPI = {
  /**
   * Get reviews for a product from localStorage
   */
  getByProductId: (productId: number): Review[] => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (!stored) return getMockReviews(productId);
      const allReviews: Review[] = JSON.parse(stored);
      const productReviews = allReviews.filter((r) => r.productId === productId);
      return productReviews.length > 0 ? productReviews : getMockReviews(productId);
    } catch {
      return getMockReviews(productId);
    }
  },

  /**
   * Add a review for a product
   */
  addReview: (
    productId: number,
    data: { rating: number; title: string; body: string }
  ): Review => {
    const review: Review = {
      id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      productId,
      userId: "guest_user",
      userName: "Guest User",
      rating: data.rating,
      title: data.title,
      body: data.body,
      createdAt: new Date().toISOString(),
      verified: false,
    };

    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(REVIEWS_STORAGE_KEY);
        const allReviews: Review[] = stored ? JSON.parse(stored) : [];
        allReviews.push(review);
        localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(allReviews));
      } catch (error) {
        console.error("Failed to save review:", error);
      }
    }

    return review;
  },
};

// Mock reviews for initial display
function getMockReviews(productId: number): Review[] {
  const mockReviews: Review[] = [
    {
      id: `mock_${productId}_1`,
      productId,
      userId: "user_1",
      userName: "Alex Johnson",
      rating: 5,
      title: "Absolutely love this product!",
      body: "This exceeded my expectations in every way. The quality is superb and delivery was fast. Highly recommend to anyone looking for a reliable purchase.",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true,
    },
    {
      id: `mock_${productId}_2`,
      productId,
      userId: "user_2",
      userName: "Sarah Mitchell",
      rating: 4,
      title: "Great value for money",
      body: "Really happy with this purchase. It does exactly what it claims and the build quality feels premium. Minor packaging issue but overall a 9/10 experience.",
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true,
    },
    {
      id: `mock_${productId}_3`,
      productId,
      userId: "user_3",
      userName: "Marcus Chen",
      rating: 4,
      title: "Solid product, would buy again",
      body: "I've now bought this twice and both times have been great. Fast shipping, good packaging, and the product itself is exactly as described.",
      createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
      verified: false,
    },
  ];
  return mockReviews;
}

// ------------------------------------------------------------
// Orders API (Mock — localStorage based)
// ------------------------------------------------------------

const ORDERS_STORAGE_KEY = "shopnext_orders";

export const ordersAPI = {
  /**
   * Get all orders for current session user
   */
  getAll: (): Order[] => {
    if (typeof window === "undefined") return getMockOrders();
    try {
      const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!stored) return getMockOrders();
      const orders: Order[] = JSON.parse(stored);
      return orders.length > 0 ? orders : getMockOrders();
    } catch {
      return getMockOrders();
    }
  },

  /**
   * Place a new order
   */
  placeOrder: (
    items: CartItem[],
    shippingAddress: Order["shippingAddress"],
    paymentMethod: string,
    totals: { subtotal: number; shipping: number; tax: number; total: number }
  ): Order => {
    const order: Order = {
      id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      userId: 1,
      items,
      status: "processing",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      shippingAddress,
      paymentMethod,
      ...totals,
      trackingNumber: `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    };

    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
        const orders: Order[] = stored ? JSON.parse(stored) : [];
        orders.unshift(order);
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
      } catch (error) {
        console.error("Failed to save order:", error);
      }
    }

    return order;
  },

  /**
   * Get order by ID
   */
  getById: (orderId: string): Order | null => {
    const orders = ordersAPI.getAll();
    return orders.find((o) => o.id === orderId) || null;
  },
};

// Mock orders for initial display
function getMockOrders(): Order[] {
  return [
    {
      id: "ORD-1234567890-ABC123",
      userId: 1,
      items: [],
      status: "delivered",
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
      shippingAddress: {
        firstName: "Mohammad",
        lastName: "Riyaz",
        email: "riyaz@example.com",
        phone: "+91 9876543210",
        address: "123 Main Street",
        city: "Chennai",
        state: "Tamil Nadu",
        zipCode: "600001",
        country: "India",
      },
      paymentMethod: "Credit Card",
      subtotal: 129.99,
      shipping: 0,
      tax: 10.4,
      total: 140.39,
      trackingNumber: "TRK9A8B7C6D5E",
    },
    {
      id: "ORD-9876543210-XYZ789",
      userId: 1,
      items: [],
      status: "shipped",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      shippingAddress: {
        firstName: "Mohammad",
        lastName: "Riyaz",
        email: "riyaz@example.com",
        phone: "+91 9876543210",
        address: "123 Main Street",
        city: "Chennai",
        state: "Tamil Nadu",
        zipCode: "600001",
        country: "India",
      },
      paymentMethod: "UPI",
      subtotal: 59.99,
      shipping: 9.99,
      tax: 4.8,
      total: 74.78,
      trackingNumber: "TRK1F2G3H4I5J",
    },
  ];
}

// ------------------------------------------------------------
// Sitemap data fetchers
// ------------------------------------------------------------

export const sitemapAPI = {
  /**
   * Get all product URLs for sitemap
   */
  getAllProductUrls: async (): Promise<{ id: number; updatedAt: string }[]> => {
    const products = await fetchAPI<Product[]>("/products", undefined, "force-cache");
    return products.map((p) => ({
      id: p.id,
      updatedAt: new Date().toISOString(),
    }));
  },

  /**
   * Get all category URLs for sitemap
   */
  getAllCategoryUrls: async (): Promise<string[]> => {
    return fetchAPI<string[]>("/products/categories", undefined, "force-cache");
  },
};

// ------------------------------------------------------------
// Utility: Price formatting
// ------------------------------------------------------------

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

// ------------------------------------------------------------
// Utility: Calculate cart totals
// ------------------------------------------------------------

export function calculateCartTotals(items: CartItem[]): {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
} {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    shipping: Math.round(shipping * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
}

// ------------------------------------------------------------
// Utility: Truncate text
// ------------------------------------------------------------

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
}

// ------------------------------------------------------------
// Utility: Capitalize first letter
// ------------------------------------------------------------

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ------------------------------------------------------------
// Utility: Generate star array for ratings
// ------------------------------------------------------------

export function generateStarArray(rating: number): ("full" | "half" | "empty")[] {
  const stars: ("full" | "half" | "empty")[] = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push("full");
    } else if (rating >= i - 0.5) {
      stars.push("half");
    } else {
      stars.push("empty");
    }
  }
  return stars;
}
