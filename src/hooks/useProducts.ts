// ============================================================
// SHOPNEXT — Products Hooks (SWR)
// ============================================================

"use client";

import useSWR from "swr";
import { Product, UseProductsReturn, UseProductReturn, UseCategoriesReturn } from "@/types";

const fetcher = async (url: string): Promise<unknown> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
  return res.json();
};

const BASE_URL = "https://fakestoreapi.com";

export function useProducts(limit?: number): UseProductsReturn {
  const url = limit ? `${BASE_URL}/products?limit=${limit}` : `${BASE_URL}/products`;
  const { data, error, isLoading, mutate } = useSWR<Product[]>(url, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    dedupingInterval: 60000,
    errorRetryCount: 3,
    errorRetryInterval: 2000,
  });
  return {
    products: data || [],
    loading: isLoading,
    error: error ? String(error.message) : null,
    refetch: () => { mutate(); },
  };
}

export function useProduct(id: number | null): UseProductReturn {
  const url = id ? `${BASE_URL}/products/${id}` : null;
  const { data, error, isLoading } = useSWR<Product>(url, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
    errorRetryCount: 3,
  });
  return {
    product: data || null,
    loading: isLoading,
    error: error ? String(error.message) : null,
  };
}

export function useCategories(): UseCategoriesReturn {
  const { data, error, isLoading } = useSWR<string[]>(
    `${BASE_URL}/products/categories`,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 300000, errorRetryCount: 3 }
  );
  return {
    categories: data || [],
    loading: isLoading,
    error: error ? String(error.message) : null,
  };
}

export function useProductsByCategory(category: string | null): UseProductsReturn {
  const url =
    category && category !== "all"
      ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
      : `${BASE_URL}/products`;
  const { data, error, isLoading, mutate } = useSWR<Product[]>(url, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
    errorRetryCount: 3,
  });
  return {
    products: data || [],
    loading: isLoading,
    error: error ? String(error.message) : null,
    refetch: () => { mutate(); },
  };
}

export function useRelatedProducts(productId: number, category: string): UseProductsReturn {
  const url = category
    ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
    : null;
  const { data, error, isLoading, mutate } = useSWR<Product[]>(url, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 120000,
  });
  const related = (data || []).filter((p) => p.id !== productId).slice(0, 4);
  return {
    products: related,
    loading: isLoading,
    error: error ? String(error.message) : null,
    refetch: () => { mutate(); },
  };
}

export function useFeaturedProducts(count: number = 8): UseProductsReturn {
  const { data, error, isLoading, mutate } = useSWR<Product[]>(
    `${BASE_URL}/products?limit=${count}`,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 300000 }
  );
  return {
    products: data || [],
    loading: isLoading,
    error: error ? String(error.message) : null,
    refetch: () => { mutate(); },
  };
}
