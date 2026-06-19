import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProductCard } from "@/components/product/ProductCard";
import { Product } from "@/types";

jest.mock("@/hooks/useCart", () => ({
  useCart: () => ({ addItem: jest.fn(), isInCart: () => false, getItemQuantity: () => 0 }),
}));
jest.mock("@/hooks/useWishlist", () => ({
  useWishlist: () => ({ toggleItem: jest.fn(), isInWishlist: () => false }),
}));
jest.mock("next/image", () => ({ __esModule: true, default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} /> }));
jest.mock("next/link", () => ({ __esModule: true, default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a> }));

const mockProduct: Product = {
  id: 1, title: "Premium Wireless Headphones", price: 49.99,
  description: "High quality headphones", category: "electronics",
  image: "https://fakestoreapi.com/img/headphones.jpg",
  rating: { rate: 4.7, count: 250 },
};

describe("ProductCard", () => {
  test("renders product title", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("Premium Wireless Headphones")).toBeInTheDocument();
  });

  test("renders formatted price", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("$49.99")).toBeInTheDocument();
  });

  test("renders product rating count", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("(250)")).toBeInTheDocument();
  });

  test("has accessible article role", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  test("links to product detail page", () => {
    render(<ProductCard product={mockProduct} />);
    const links = screen.getAllByRole("link");
    const productLinks = links.filter((l) => l.getAttribute("href")?.includes("/products/1"));
    expect(productLinks.length).toBeGreaterThan(0);
  });

  test("shows Top Rated badge for high-rated products", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("Top Rated")).toBeInTheDocument();
  });

  test("wishlist button has correct aria-label", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByLabelText(/Add Premium Wireless Headphones to wishlist/i)).toBeInTheDocument();
  });
});
