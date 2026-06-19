// ============================================================
// SHOPNEXT — Complete Type Definitions
// ============================================================

// ------------------------------------------------------------
// Product Types
// ------------------------------------------------------------

export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
}

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  columns?: 2 | 3 | 4;
}

export interface ProductFilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
}

export interface ProductFilterProps {
  filters: ProductFilterState;
  categories: string[];
  onFilterChange: (filters: ProductFilterState) => void;
  onReset: () => void;
}

export interface ProductSortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "rating-asc"
  | "title-asc"
  | "title-desc";

// ------------------------------------------------------------
// Cart Types
// ------------------------------------------------------------

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  isInCart: (productId: number) => boolean;
  getItemQuantity: (productId: number) => number;
}

export interface CartItemProps {
  item: CartItem;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

export interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

// ------------------------------------------------------------
// Wishlist Types
// ------------------------------------------------------------

export interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  clearWishlist: () => void;
}

// ------------------------------------------------------------
// UI State Types
// ------------------------------------------------------------

export interface UIState {
  searchQuery: string;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  toasts: Toast[];
  setSearchQuery: (query: string) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
}

export interface Toast {
  id: string;
  title: string;
  description?: string;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
}

// ------------------------------------------------------------
// Review Types
// ------------------------------------------------------------

export interface Review {
  id: string;
  productId: number;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
}

export interface ReviewFormData {
  rating: number;
  title: string;
  body: string;
}

export interface ProductReviewsProps {
  productId: number;
  rating: ProductRating;
}

// ------------------------------------------------------------
// User / Account Types
// ------------------------------------------------------------

export interface User {
  id: number;
  email: string;
  username: string;
  name: {
    firstname: string;
    lastname: string;
  };
  phone: string;
  address: {
    city: string;
    street: string;
    number: number;
    zipcode: string;
    geolocation: {
      lat: string;
      long: string;
    };
  };
}

export interface Order {
  id: string;
  userId: number;
  items: CartItem[];
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  trackingNumber?: string;
}

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

// ------------------------------------------------------------
// Checkout Types
// ------------------------------------------------------------

export type CheckoutStep = "shipping" | "payment" | "review" | "confirmation";

export interface CheckoutState {
  step: CheckoutStep;
  shippingAddress: ShippingAddress;
  paymentInfo: PaymentInfo;
  setStep: (step: CheckoutStep) => void;
  setShippingAddress: (address: ShippingAddress) => void;
  setPaymentInfo: (info: PaymentInfo) => void;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentInfo {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
  saveCard: boolean;
}

export interface ShippingFormProps {
  defaultValues?: Partial<ShippingAddress>;
  onSubmit: (data: ShippingAddress) => void;
}

export interface PaymentFormProps {
  onSubmit: (data: PaymentInfo) => void;
  onBack: () => void;
}

// ------------------------------------------------------------
// Search Types
// ------------------------------------------------------------

export interface SearchState {
  query: string;
  results: Product[];
  suggestions: string[];
  loading: boolean;
  error: string | null;
}

export interface SearchSuggestionsProps {
  query: string;
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  visible: boolean;
}

export interface SearchResultsProps {
  products: Product[];
  query: string;
  loading: boolean;
  total: number;
}

// ------------------------------------------------------------
// API Response Types
// ------------------------------------------------------------

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ------------------------------------------------------------
// SEO Types
// ------------------------------------------------------------

export interface SEOMeta {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "product" | "article";
  canonical?: string;
  noIndex?: boolean;
}

export interface ProductSEOProps {
  product: Product;
}

export interface JSONLDProduct {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  image: string;
  sku: string;
  brand: {
    "@type": string;
    name: string;
  };
  offers: {
    "@type": string;
    price: number;
    priceCurrency: string;
    availability: string;
    url: string;
  };
  aggregateRating: {
    "@type": string;
    ratingValue: number;
    reviewCount: number;
  };
}

// ------------------------------------------------------------
// Component Prop Types
// ------------------------------------------------------------

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export interface BadgeProps {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "outline";
  size?: "sm" | "md";
  children: React.ReactNode;
  className?: string;
}

export interface RatingProps {
  value: number;
  count?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (value: number) => void;
  className?: string;
}

export interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular" | "card";
  width?: string | number;
  height?: string | number;
  count?: number;
}

export interface NavbarProps {
  transparent?: boolean;
}

export interface FooterProps {
  minimal?: boolean;
}

// ------------------------------------------------------------
// Hook Return Types
// ------------------------------------------------------------

export interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export interface UseProductReturn {
  product: Product | null;
  loading: boolean;
  error: string | null;
}

export interface UseCategoriesReturn {
  categories: string[];
  loading: boolean;
  error: string | null;
}

export interface UseSearchReturn {
  results: Product[];
  suggestions: string[];
  loading: boolean;
  error: string | null;
  search: (query: string) => void;
  clearResults: () => void;
}

export interface UseCartReturn {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: number) => boolean;
}

export interface UseWishlistReturn {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
}

// ------------------------------------------------------------
// Filter & Sort Utilities
// ------------------------------------------------------------

export interface FilteredProductsOptions {
  products: Product[];
  filters: ProductFilterState;
  sortBy: SortOption;
  searchQuery?: string;
}

export const DEFAULT_FILTERS: ProductFilterState = {
  category: "all",
  minPrice: 0,
  maxPrice: 1000,
  minRating: 0,
};

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Best Rated" },
  { value: "rating-asc", label: "Lowest Rated" },
  { value: "title-asc", label: "Name: A to Z" },
  { value: "title-desc", label: "Name: Z to A" },
];

export const CATEGORY_LABELS: Record<string, string> = {
  all: "All Products",
  "electronics": "Electronics",
  "jewelery": "Jewellery",
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

export const SHIPPING_COST = 9.99;
export const FREE_SHIPPING_THRESHOLD = 100;
export const TAX_RATE = 0.08;

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: "warning",
  processing: "info",
  shipped: "info",
  delivered: "success",
  cancelled: "danger",
  refunded: "warning",
};
