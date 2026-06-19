// ============================================================
// SHOPNEXT — Utility Functions
// ============================================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Product,
  ProductFilterState,
  SortOption,
  FilteredProductsOptions,
} from "@/types";

// ------------------------------------------------------------
// Tailwind class merging utility
// ------------------------------------------------------------

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ------------------------------------------------------------
// Product filtering and sorting
// ------------------------------------------------------------

export function filterAndSortProducts({
  products,
  filters,
  sortBy,
  searchQuery,
}: FilteredProductsOptions): Product[] {
  let filtered = [...products];

  // Filter by search query
  if (searchQuery && searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (filters.category && filters.category !== "all") {
    filtered = filtered.filter((p) => p.category === filters.category);
  }

  // Filter by price range
  filtered = filtered.filter(
    (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
  );

  // Filter by minimum rating
  if (filters.minRating > 0) {
    filtered = filtered.filter((p) => p.rating.rate >= filters.minRating);
  }

  // Sort products
  switch (sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      filtered.sort((a, b) => b.rating.rate - a.rating.rate);
      break;
    case "rating-asc":
      filtered.sort((a, b) => a.rating.rate - b.rating.rate);
      break;
    case "title-asc":
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "title-desc":
      filtered.sort((a, b) => b.title.localeCompare(a.title));
      break;
    default:
      break;
  }

  return filtered;
}

// ------------------------------------------------------------
// Get min and max prices from product list
// ------------------------------------------------------------

export function getPriceRange(products: Product[]): { min: number; max: number } {
  if (!products.length) return { min: 0, max: 1000 };
  const prices = products.map((p) => p.price);
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}

// ------------------------------------------------------------
// Debounce utility
// ------------------------------------------------------------

export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return function (...args: Parameters<T>) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// ------------------------------------------------------------
// Throttle utility
// ------------------------------------------------------------

export function throttle<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return function (...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// ------------------------------------------------------------
// Format date
// ------------------------------------------------------------

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
}

export function formatDateShort(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
}

export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count !== 1 ? "s" : ""} ago`;
    }
  }

  return "just now";
}

// ------------------------------------------------------------
// Format currency
// ------------------------------------------------------------

export function formatCurrency(
  amount: number,
  currency: string = "USD",
  locale: string = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// ------------------------------------------------------------
// Generate unique ID
// ------------------------------------------------------------

export function generateId(prefix: string = "id"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ------------------------------------------------------------
// Clamp a number between min and max
// ------------------------------------------------------------

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

// ------------------------------------------------------------
// Check if running on client
// ------------------------------------------------------------

export function isClient(): boolean {
  return typeof window !== "undefined";
}

// ------------------------------------------------------------
// Local storage helpers
// ------------------------------------------------------------

export function getLocalStorage<T>(key: string, defaultValue: T): T {
  if (!isClient()) return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setLocalStorage<T>(key: string, value: T): void {
  if (!isClient()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("LocalStorage error:", error);
  }
}

export function removeLocalStorage(key: string): void {
  if (!isClient()) return;
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.error("LocalStorage error:", error);
  }
}

// ------------------------------------------------------------
// Validate email
// ------------------------------------------------------------

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ------------------------------------------------------------
// Validate phone number
// ------------------------------------------------------------

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
}

// ------------------------------------------------------------
// Validate credit card number (Luhn algorithm)
// ------------------------------------------------------------

export function isValidCardNumber(cardNumber: string): boolean {
  const num = cardNumber.replace(/\D/g, "");
  if (num.length < 13 || num.length > 19) return false;

  let sum = 0;
  let isEven = false;

  for (let i = num.length - 1; i >= 0; i--) {
    let digit = parseInt(num.charAt(i), 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

// ------------------------------------------------------------
// Format card number with spaces
// ------------------------------------------------------------

export function formatCardNumber(value: string): string {
  const num = value.replace(/\D/g, "").slice(0, 16);
  return num.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

// ------------------------------------------------------------
// Format expiry date
// ------------------------------------------------------------

export function formatExpiryDate(value: string): string {
  const num = value.replace(/\D/g, "").slice(0, 4);
  if (num.length >= 2) {
    return `${num.slice(0, 2)}/${num.slice(2)}`;
  }
  return num;
}

// ------------------------------------------------------------
// Get card type from number
// ------------------------------------------------------------

export function getCardType(cardNumber: string): string {
  const num = cardNumber.replace(/\D/g, "");
  if (/^4/.test(num)) return "Visa";
  if (/^5[1-5]/.test(num)) return "Mastercard";
  if (/^3[47]/.test(num)) return "American Express";
  if (/^6011/.test(num)) return "Discover";
  return "Card";
}

// ------------------------------------------------------------
// Scroll to top
// ------------------------------------------------------------

export function scrollToTop(smooth: boolean = true): void {
  if (!isClient()) return;
  window.scrollTo({
    top: 0,
    behavior: smooth ? "smooth" : "auto",
  });
}

// ------------------------------------------------------------
// Copy to clipboard
// ------------------------------------------------------------

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!isClient()) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// ------------------------------------------------------------
// Get product image placeholder
// ------------------------------------------------------------

export function getImagePlaceholder(width: number = 400, height: number = 400): string {
  return `data:image/svg+xml;base64,${Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="sans-serif" font-size="14">
        Loading...
      </text>
    </svg>`
  ).toString("base64")}`;
}

// ------------------------------------------------------------
// Group products by category
// ------------------------------------------------------------

export function groupProductsByCategory(
  products: Product[]
): Record<string, Product[]> {
  return products.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);
}

// ------------------------------------------------------------
// Paginate array
// ------------------------------------------------------------

export function paginate<T>(
  array: T[],
  page: number,
  itemsPerPage: number
): { data: T[]; totalPages: number; hasMore: boolean } {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return {
    data: array.slice(startIndex, endIndex),
    totalPages: Math.ceil(array.length / itemsPerPage),
    hasMore: endIndex < array.length,
  };
}

// ------------------------------------------------------------
// Deep clone an object
// ------------------------------------------------------------

export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// ------------------------------------------------------------
// Slugify a string
// ------------------------------------------------------------

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ------------------------------------------------------------
// Get order status color class
// ------------------------------------------------------------

export function getOrderStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    pending: "text-amber-600 bg-amber-50 border-amber-200",
    processing: "text-blue-600 bg-blue-50 border-blue-200",
    shipped: "text-indigo-600 bg-indigo-50 border-indigo-200",
    delivered: "text-emerald-600 bg-emerald-50 border-emerald-200",
    cancelled: "text-red-600 bg-red-50 border-red-200",
    refunded: "text-orange-600 bg-orange-50 border-orange-200",
  };
  return colorMap[status] || "text-gray-600 bg-gray-50 border-gray-200";
}

// ------------------------------------------------------------
// Validate zip code
// ------------------------------------------------------------

export function isValidZipCode(zipCode: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zipCode) || /^[A-Z]\d[A-Z] \d[A-Z]\d$/.test(zipCode);
}

// ------------------------------------------------------------
// Calculate discount percentage
// ------------------------------------------------------------

export function calculateDiscount(originalPrice: number, salePrice: number): number {
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

// ------------------------------------------------------------
// Range array generator
// ------------------------------------------------------------

export function range(start: number, end: number, step: number = 1): number[] {
  const arr: number[] = [];
  for (let i = start; i <= end; i += step) {
    arr.push(i);
  }
  return arr;
}
