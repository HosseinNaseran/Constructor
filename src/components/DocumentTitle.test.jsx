import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import DocumentTitle from "./DocumentTitle";
import { LanguageProvider } from "../context/LanguageContext";

const titleAt = (path) => {
  render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[path]}>
        <DocumentTitle />
      </MemoryRouter>
    </LanguageProvider>
  );
  return document.title;
};

describe("DocumentTitle", () => {
  it.each([
    ["/", "Constructor"],
    ["/sale", "Sale | Constructor"],
    ["/account/orders", "My Orders | Constructor"],
    ["/catalog/smartphones", "Smartphones | Constructor"],
    ["/info/delivery", "Delivery | Constructor"],
    ["/nowhere", "Page Not Found | Constructor"],
  ])("sets the title for %s", (path, expected) => {
    expect(titleAt(path)).toBe(expected);
  });

  it("leaves the title to the product page on product routes", () => {
    document.title = "Phone X | Constructor";
    expect(titleAt("/product/3")).toBe("Phone X | Constructor");
  });
});
