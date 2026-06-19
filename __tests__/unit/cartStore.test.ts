import { renderHook, act } from "@testing-library/react";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types";

const mockProduct: Product = {
  id: 1, title: "Test Product", price: 29.99,
  description: "A test product", category: "electronics",
  image: "https://fakestoreapi.com/img/test.jpg",
  rating: { rate: 4.5, count: 120 },
};

describe("Cart Store", () => {
  beforeEach(() => { useCartStore.getState().clearCart(); });

  test("adds item to cart", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); });
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].product.id).toBe(1);
    expect(result.current.items[0].quantity).toBe(1);
  });

  test("increments quantity on duplicate add", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); result.current.addItem(mockProduct); });
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
  });

  test("removes item from cart", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); result.current.removeItem(1); });
    expect(result.current.items).toHaveLength(0);
  });

  test("updates item quantity", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); result.current.updateQuantity(1, 5); });
    expect(result.current.items[0].quantity).toBe(5);
  });

  test("removes item when quantity set to 0", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); result.current.updateQuantity(1, 0); });
    expect(result.current.items).toHaveLength(0);
  });

  test("calculates total items correctly", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); result.current.addItem(mockProduct); });
    expect(result.current.getTotalItems()).toBe(2);
  });

  test("calculates total price correctly", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); result.current.updateQuantity(1, 3); });
    expect(result.current.getTotalPrice()).toBeCloseTo(89.97);
  });

  test("clears entire cart", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); result.current.clearCart(); });
    expect(result.current.items).toHaveLength(0);
  });

  test("checks if product is in cart", () => {
    const { result } = renderHook(() => useCartStore());
    act(() => { result.current.addItem(mockProduct); });
    expect(result.current.isInCart(1)).toBe(true);
    expect(result.current.isInCart(999)).toBe(false);
  });

  test("toggles cart open state", () => {
    const { result } = renderHook(() => useCartStore());
    expect(result.current.isOpen).toBe(false);
    act(() => { result.current.openCart(); });
    expect(result.current.isOpen).toBe(true);
    act(() => { result.current.closeCart(); });
    expect(result.current.isOpen).toBe(false);
  });
});
