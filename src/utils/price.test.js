import { describe, expect, it } from "vitest";
import { finalPrice, hasDiscount } from "./price";

describe("finalPrice", () => {
  it("applies the discount and rounds to cents", () => {
    expect(finalPrice({ price: 100, discountPercentage: 12.5 })).toBe(87.5);
    expect(finalPrice({ price: 19.99, discountPercentage: 7.17 })).toBe(18.56);
  });

  it("returns the list price when there is no discount", () => {
    expect(finalPrice({ price: 49.9 })).toBe(49.9);
    expect(finalPrice({ price: 49.9, discountPercentage: 0 })).toBe(49.9);
  });
});

describe("hasDiscount", () => {
  it("is true from a 1% discount", () => {
    expect(hasDiscount({ discountPercentage: 1 })).toBe(true);
    expect(hasDiscount({ discountPercentage: 0.4 })).toBe(false);
    expect(hasDiscount({})).toBe(false);
  });
});
