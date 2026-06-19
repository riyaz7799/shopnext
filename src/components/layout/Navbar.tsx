// ============================================================
// SHOPNEXT — Apple-Style Navbar
// ============================================================

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown, Zap, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  {
    label: "Categories", href: "#",
    children: [
      { label: "Electronics", href: "/products?category=electronics", emoji: "⚡" },
      { label: "Jewellery", href: "/products?category=jewelery", emoji: "💎" },
      { label: "Men's Clothing", href: "/products?category=men's clothing", emoji: "👔" },
      { label: "Women's Clothing", href: "/products?category=women's clothing", emoji: "👗" },
    ],
  },
  { label: "Account", href: "/account" },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);

  const cartItems = useCartStore((s) => s.items);
  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 1);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchInput.trim())}`);
      setSearchOpen(false);
      setSearchInput("");
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar" role="banner">
        <p>
          Free shipping on orders over $100 &nbsp;·&nbsp;
          <Link href="/products" className="underline underline-offset-2 hover:text-white transition-colors">Shop Now</Link>
        </p>
      </div>

      {/* Navbar */}
      <header
        className={cn(
          "sticky top-0 z-[200] transition-all duration-300",
          scrolled ? "glass shadow-apple-sm" : "bg-white/90 backdrop-blur-xl"
        )}
        role="banner"
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center h-14 gap-6">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg" aria-label="ShopNext Home">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-sm">
                <Zap size={14} className="text-white" aria-hidden="true" />
              </div>
              <span className="font-semibold text-[15px] tracking-tight text-neutral-900 hidden sm:block">
                Shop<span className="text-blue-600">Next</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-0.5 flex-1">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.label} ref={categoryRef} className="relative">
                    <button
                      onClick={() => setCategoryOpen((o) => !o)}
                      aria-expanded={categoryOpen}
                      aria-haspopup="true"
                      className={cn(
                        "flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200",
                        "text-neutral-600 hover:text-neutral-900 hover:bg-black/5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      )}
                    >
                      {link.label}
                      <ChevronDown size={13} className={cn("transition-transform duration-200 text-neutral-400", categoryOpen && "rotate-180")} aria-hidden="true" />
                    </button>
                    {categoryOpen && (
                      <div role="menu" className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-apple-lg border border-black/5 py-2 animate-scale-in z-50 overflow-hidden">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            role="menuitem"
                            onClick={() => setCategoryOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors focus-visible:outline-none focus-visible:bg-blue-50"
                          >
                            <span className="text-base" aria-hidden="true">{child.emoji}</span>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                      pathname === link.href
                        ? "text-blue-600 bg-blue-50"
                        : "text-neutral-600 hover:text-neutral-900 hover:bg-black/5"
                    )}
                    aria-current={pathname === link.href ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            <div className="flex-1 hidden md:block" />

            {/* Right Icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2 rounded-xl text-neutral-500 hover:text-neutral-900 hover:bg-black/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Search size={18} aria-hidden="true" />
              </button>

              {/* Wishlist */}
              <Link href="/account?tab=wishlist" aria-label={`Wishlist (${wishlistCount})`}
                className="relative p-2 rounded-xl text-neutral-500 hover:text-neutral-900 hover:bg-black/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                <Heart size={18} aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce-in" aria-hidden="true">
                    {wishlistCount > 9 ? "9+" : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                aria-label={`Cart (${totalItems} items)`}
                className="relative p-2 rounded-xl text-neutral-500 hover:text-neutral-900 hover:bg-black/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <ShoppingBag size={18} aria-hidden="true" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center animate-bounce-in" aria-hidden="true">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>

              {/* Account */}
              <Link href="/account" aria-label="Account"
                className="hidden sm:flex p-2 rounded-xl text-neutral-500 hover:text-neutral-900 hover:bg-black/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                <User size={18} aria-hidden="true" />
              </Link>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="md:hidden p-2 rounded-xl text-neutral-500 hover:bg-black/5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Full-screen Search */}
      {searchOpen && (
        <div className="fixed inset-0 z-[500] bg-black/30 backdrop-blur-sm flex items-start justify-center pt-20 px-4" onClick={(e) => { if (e.target === e.currentTarget) { setSearchOpen(false); setSearchInput(""); } }}>
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-apple-xl overflow-hidden animate-scale-in">
            <form onSubmit={handleSearch} role="search">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-100">
                <Search size={20} className="text-neutral-400 shrink-0" aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search products, categories..."
                  aria-label="Search"
                  className="flex-1 text-base text-neutral-900 placeholder-neutral-400 bg-transparent outline-none"
                />
                <button type="button" onClick={() => { setSearchOpen(false); setSearchInput(""); }}
                  className="text-xs font-medium text-blue-600 hover:text-blue-800 focus-visible:outline-none focus-visible:underline px-1">
                  Cancel
                </button>
              </div>
            </form>
            <div className="px-5 py-4">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-3">Trending Searches</p>
              <div className="flex flex-wrap gap-2">
                {["Wireless Headphones", "Men's Jacket", "Gold Ring", "Smart Watch", "Laptop"].map((term) => (
                  <button
                    key={term}
                    onClick={() => { router.push(`/search?q=${encodeURIComponent(term)}`); setSearchOpen(false); setSearchInput(""); }}
                    className="px-3 py-1.5 bg-neutral-100 text-neutral-700 text-sm rounded-full hover:bg-blue-50 hover:text-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[300] md:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <nav className="absolute top-0 right-0 bottom-0 w-72 bg-white shadow-apple-xl flex flex-col animate-slide-in-right" aria-label="Mobile navigation">
            <div className="flex items-center justify-between p-5 border-b border-neutral-100">
              <span className="font-semibold text-neutral-900">Menu</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close" className="p-2 rounded-xl hover:bg-neutral-100 transition-colors">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-3 px-3">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.label} className="mb-1">
                    <p className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-widest">{link.label}</p>
                    {link.children.map((child) => (
                      <Link key={child.label} href={child.href} onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-neutral-700 hover:bg-neutral-50 transition-colors">
                        <span aria-hidden="true">{child.emoji}</span>{child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                    className={cn("flex items-center px-3 py-2.5 rounded-xl text-sm font-medium mb-0.5 transition-colors",
                      pathname === link.href ? "bg-blue-50 text-blue-700" : "text-neutral-700 hover:bg-neutral-50")}>
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

export default Navbar;
