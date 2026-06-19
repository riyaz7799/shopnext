// ============================================================
// SHOPNEXT — SearchBar with Autocomplete
// ============================================================

"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X, TrendingUp, Clock, ArrowRight } from "lucide-react";
import { cn, debounce } from "@/lib/utils";
import { Product } from "@/types";
import Image from "next/image";

const TRENDING = ["wireless headphones", "men's jacket", "gold ring", "laptop", "smart watch"];

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
  onClose?: () => void;
}

export function SearchBar({ placeholder = "Search products...", className, autoFocus, onClose }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus();
    try {
      const saved = JSON.parse(localStorage.getItem("shopnext_search_history") || "[]");
      setHistory(saved.slice(0, 5));
    } catch {}
  }, [autoFocus]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchSuggestions = useCallback(
    debounce(async (q: string) => {
      if (q.length < 2) { setSuggestions([]); setLoading(false); return; }
      setLoading(true);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const products: Product[] = await res.json();
        const matched = products
          .filter((p) => p.title.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase()))
          .slice(0, 5);
        setSuggestions(matched);
      } catch {}
      finally { setLoading(false); }
    }, 300),
    []
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    fetchSuggestions(val);
  };

  const saveHistory = (q: string) => {
    try {
      const existing = JSON.parse(localStorage.getItem("shopnext_search_history") || "[]") as string[];
      const updated = [q, ...existing.filter((h) => h !== q)].slice(0, 5);
      localStorage.setItem("shopnext_search_history", JSON.stringify(updated));
      setHistory(updated);
    } catch {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      saveHistory(query.trim());
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setFocused(false);
      onClose?.();
    }
  };

  const handleSelect = (term: string) => {
    setQuery(term);
    saveHistory(term);
    router.push(`/search?q=${encodeURIComponent(term)}`);
    setFocused(false);
    onClose?.();
  };

  const showDropdown = focused && (query.length === 0 || suggestions.length > 0 || loading);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <form onSubmit={handleSubmit} role="search">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={handleChange}
            onFocus={() => setFocused(true)}
            placeholder={placeholder}
            aria-label="Search products"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            aria-controls="search-suggestions"
            autoComplete="off"
            className={cn(
              "w-full h-10 pl-9 pr-9 rounded-xl border border-neutral-200 bg-white",
              "text-sm text-neutral-900 placeholder-neutral-400",
              "transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent",
              focused && "ring-2 ring-indigo-500 border-transparent"
            )}
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); setSuggestions([]); inputRef.current?.focus(); }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 transition-colors"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </form>

      {/* Dropdown */}
      {showDropdown && (
        <div
          id="search-suggestions"
          role="listbox"
          aria-label="Search suggestions"
          className="absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-100 rounded-2xl shadow-xl z-50 overflow-hidden animate-scale-in"
        >
          {/* Loading */}
          {loading && (
            <div className="px-4 py-3 text-sm text-neutral-400 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" aria-hidden="true" />
              Searching...
            </div>
          )}

          {/* Suggestions from API */}
          {!loading && suggestions.length > 0 && (
            <div>
              <p className="px-4 pt-3 pb-1.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Products</p>
              {suggestions.map((product) => (
                <button
                  key={product.id}
                  role="option"
                  aria-selected="false"
                  onClick={() => handleSelect(product.title)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-neutral-50 transition-colors text-left focus-visible:outline-none focus-visible:bg-indigo-50"
                >
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 overflow-hidden shrink-0 flex items-center justify-center">
                    <Image src={product.image} alt="" width={36} height={36} className="object-contain p-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-neutral-900 line-clamp-1">{product.title}</p>
                    <p className="text-xs text-neutral-400 capitalize">{product.category} • ${product.price.toFixed(2)}</p>
                  </div>
                  <ArrowRight size={12} className="text-neutral-300 shrink-0" aria-hidden="true" />
                </button>
              ))}
              <div className="px-4 py-2.5 border-t border-neutral-50">
                <button
                  onClick={handleSubmit as unknown as React.MouseEventHandler}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1 focus-visible:outline-none focus-visible:underline"
                >
                  See all results for &ldquo;{query}&rdquo; <ArrowRight size={11} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Empty state with history + trending */}
          {!loading && query.length === 0 && (
            <div className="py-3">
              {history.length > 0 && (
                <div className="mb-3">
                  <p className="px-4 pb-1.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock size={11} aria-hidden="true" /> Recent Searches
                  </p>
                  {history.map((h) => (
                    <button
                      key={h}
                      role="option"
                      aria-selected="false"
                      onClick={() => handleSelect(h)}
                      className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-neutral-50 transition-colors text-left focus-visible:outline-none focus-visible:bg-indigo-50"
                    >
                      <Clock size={13} className="text-neutral-300 shrink-0" aria-hidden="true" />
                      <span className="text-sm text-neutral-700">{h}</span>
                    </button>
                  ))}
                </div>
              )}
              <div>
                <p className="px-4 pb-1.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp size={11} aria-hidden="true" /> Trending
                </p>
                {TRENDING.map((term) => (
                  <button
                    key={term}
                    role="option"
                    aria-selected="false"
                    onClick={() => handleSelect(term)}
                    className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-neutral-50 transition-colors text-left focus-visible:outline-none focus-visible:bg-indigo-50"
                  >
                    <TrendingUp size={13} className="text-indigo-300 shrink-0" aria-hidden="true" />
                    <span className="text-sm text-neutral-700 capitalize">{term}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
