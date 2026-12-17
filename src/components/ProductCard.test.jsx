import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProductCard from "./ProductCard";

const product = {
  id: 7,
  title: "Phone X",
  price: 100,
  discountPercentage: 10,
  thumbnail: "phone.webp",
};

const renderCard = (p) =>
  render(
    <MemoryRouter>
      <ProductCard product={p} />
    </MemoryRouter>
  );

describe("ProductCard", () => {
  it("links to the product and shows the discounted price, old price and badge", () => {
    renderCard(product);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/product/7");
    expect(screen.getByText("Phone X", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText("$90")).toBeInTheDocument();
    expect(screen.getByText("$100")).toHaveClass("line-through");
    expect(screen.getByText("-10%")).toBeInTheDocument();
  });

  it("hides the badge and old price without a discount", () => {
    renderCard({ ...product, discountPercentage: 0 });
    expect(screen.getByText("$100")).not.toHaveClass("line-through");
    expect(screen.queryByText(/^-\d+%$/)).not.toBeInTheDocument();
  });
});
