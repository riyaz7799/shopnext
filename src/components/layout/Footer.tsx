// ============================================================
// SHOPNEXT — Footer Component
// ============================================================

"use client";

import React from "react";
import Link from "next/link";
import { Zap, Mail, Phone, MapPin, Shield, Truck, RotateCcw, CreditCard, Send, MessageCircle, Video, AtSign } from "lucide-react";

const FOOTER_LINKS = {
  shop: [
    { label: "All Products", href: "/products" },
    { label: "Electronics", href: "/products?category=electronics" },
    { label: "Jewellery", href: "/products?category=jewelery" },
    { label: "Men's Clothing", href: "/products?category=men's clothing" },
    { label: "Women's Clothing", href: "/products?category=women's clothing" },
  ],
  account: [
    { label: "My Account", href: "/account" },
    { label: "Order History", href: "/account?tab=orders" },
    { label: "Wishlist", href: "/account?tab=wishlist" },
    { label: "Shopping Cart", href: "/cart" },
    { label: "Track Order", href: "/account?tab=orders" },
  ],
  support: [
    { label: "Help Centre", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "Returns & Refunds", href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Size Guide", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

const TRUST_BADGES = [
  { icon: Truck, label: "Free Shipping", desc: "On orders over $100" },
  { icon: RotateCcw, label: "Easy Returns", desc: "30-day return policy" },
  { icon: Shield, label: "Secure Payment", desc: "256-bit SSL encryption" },
  { icon: CreditCard, label: "Multiple Payment", desc: "Cards, UPI & more" },
];

const SOCIAL_LINKS = [
  { icon: Send, label: "Twitter / X", href: "#" },
  { icon: AtSign, label: "Instagram", href: "#" },
  { icon: MessageCircle, label: "Facebook", href: "#" },
  { icon: Video, label: "YouTube", href: "#" },
];

export function Footer() {
  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300" role="contentinfo">
      {/* Trust Badges */}
      <div className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center shrink-0">
                  <badge.icon size={20} className="text-indigo-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{badge.label}</p>
                  <p className="text-xs text-neutral-400">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <Zap size={16} className="text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-lg text-white">Shop<span className="text-indigo-400">Next</span></span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs mb-6">
              Your one-stop destination for premium products at unbeatable prices. Shop smarter, live better.
            </p>
            <div className="space-y-2.5">
              <a href="mailto:support@shopnext.com" className="flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors">
                <Mail size={14} className="text-indigo-400" aria-hidden="true" />
                support@shopnext.com
              </a>
              <a href="tel:+18005678910" className="flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors">
                <Phone size={14} className="text-indigo-400" aria-hidden="true" />
                +1 (800) 567-8910
              </a>
              <div className="flex items-start gap-2.5 text-sm text-neutral-400">
                <MapPin size={14} className="text-indigo-400 mt-0.5 shrink-0" aria-hidden="true" />
                <span>123 Commerce Street, San Francisco, CA 94105</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-6">
              {SOCIAL_LINKS.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-indigo-600 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
                  <social.icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Shop", links: FOOTER_LINKS.shop },
            { title: "Account", links: FOOTER_LINKS.account },
            { title: "Support", links: FOOTER_LINKS.support },
            { title: "Company", links: FOOTER_LINKS.company },
          ].map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{section.title}</h3>
              <ul className="space-y-2.5" role="list">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-10 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-base font-semibold text-white mb-1">Subscribe to our newsletter</h3>
              <p className="text-sm text-neutral-400">Get the latest deals and product updates straight to your inbox.</p>
            </div>
            <form onSubmit={handleNewsletter} className="flex gap-2 w-full md:w-auto" aria-label="Newsletter subscription">
              <input type="email" placeholder="Enter your email" aria-label="Email address"
                className="flex-1 md:w-64 h-11 px-4 rounded-xl bg-neutral-800 border border-neutral-700 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
              <button type="submit" className="h-11 px-5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} ShopNext Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <Link key={item} href="#" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">{item}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
