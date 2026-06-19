// ============================================================
// SHOPNEXT — Search Hook
// ============================================================

"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Product, UseSearchReturn } from "@/types";
import { debounce } from "@/lib/utils";

const BASE_URL = "https://fakestoreapi.com";

let cachedProducts: Product[] | null = null;

async function getAllProducts(): Promise<Product[]> {
  if (cachedProducts) return cachedProducts;
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  cachedProducts = await res.json();
  return cachedProducts as Product[];
}

export function useSearch(): UseSearchReturn {
  const [results, setResults] = useState<Product[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const search = useCallback(
    debounce(async (query: string) => {
      if (!query || query.trim().length < 1) {
        setResults([]);
        setSuggestions([]);
        setLoading(false);
        return;
      }

      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const products = await getAllProducts();
        const q = query.toLowerCase().trim();

        const matched = products.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );

        const suggestionList = products
          .filter((p) => p.title.toLowerCase().includes(q))
          .map((p) => p.title)
          .slice(0, 6);

        setResults(matched);
        setSuggestions(suggestionList);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message || "Search failed. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    }, 350),
    []
  );

  const clearResults = useCallback(() => {
    setResults([]);
    setSuggestions([]);
    setError(null);
  }, []);

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  return { results, suggestions, loading, error, search, clearResults };
}
