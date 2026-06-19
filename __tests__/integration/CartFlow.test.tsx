import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types";

const mockProduct: Product = {
  id: 5, title: "Integration Test Product", price: 39.99,
  description: "Used for integration testing", category: "electronics",
  image: "https://fakestoreapi.com/img/test.jpg",
  rating: { rate: 4.2, count: 88 },
};

function CartCounter() {
  const items = useCartStore((s) => s.items);
  const total = items.reduce((sum, i) => sum + i.quantity, 0);
  return <div data-testid="cart-count">{total}</div>;
}

function AddToCartBtn({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  return <button onClick={() => addItem(product)} aria-label={`Add ${product.title} to cart`}>Add to Cart</button>;
}

function RemoveBtn({ productId }: { productId: number }) {
  const removeItem = useCartStore((s) => s.removeItem);
  return <button onClick={() => removeItem(productId)} aria-label="Remove item">Remove</button>;
}

describe("Cart Integration Flow", () => {
  beforeEach(() => { useCartStore.getState().clearCart(); });

  test("adding product updates cart count", () => {
    render(<><CartCounter /><AddToCartBtn product={mockProduct} /></>);
    expect(screen.getByTestId("cart-count")).toHaveTextContent("0");
    fireEvent.click(screen.getByLabelText(/Add Integration Test Product to cart/));
    expect(screen.getByTestId("cart-count")).toHaveTextContent("1");
  });

  test("adding same product increases quantity", () => {
    render(<><CartCounter /><AddToCartBtn product={mockProduct} /></>);
    fireEvent.click(screen.getByLabelText(/Add Integration Test Product to cart/));
    fireEvent.click(screen.getByLabelText(/Add Integration Test Product to cart/));
    expect(screen.getByTestId("cart-count")).toHaveTextContent("2");
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  test("removing product updates cart count", () => {
    render(<><CartCounter /><AddToCartBtn product={mockProduct} /><RemoveBtn productId={5} /></>);
    fireEvent.click(screen.getByLabelText(/Add Integration Test Product to cart/));
    expect(screen.getByTestId("cart-count")).toHaveTextContent("1");
    fireEvent.click(screen.getByLabelText("Remove item"));
    expect(screen.getByTestId("cart-count")).toHaveTextContent("0");
  });

  test("cart persists across re-renders", () => {
    const { unmount } = render(<><CartCounter /><AddToCartBtn product={mockProduct} /></>);
    fireEvent.click(screen.getByLabelText(/Add Integration Test Product to cart/));
    unmount();
    render(<CartCounter />);
    expect(screen.getByTestId("cart-count")).toHaveTextContent("1");
  });
});
