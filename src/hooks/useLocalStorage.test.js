import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useLocalStorage from "./useLocalStorage";

describe("useLocalStorage", () => {
  it("starts from the initial value and persists updates", () => {
    const { result } = renderHook(() => useLocalStorage("wishlist", []));
    expect(result.current[0]).toEqual([]);

    act(() => result.current[1]([{ id: 1 }]));
    expect(result.current[0]).toEqual([{ id: 1 }]);
    expect(JSON.parse(localStorage.getItem("wishlist"))).toEqual([{ id: 1 }]);
  });

  it("restores a saved value", () => {
    localStorage.setItem("compare", JSON.stringify([{ id: 9 }]));
    const { result } = renderHook(() => useLocalStorage("compare", []));
    expect(result.current[0]).toEqual([{ id: 9 }]);
  });

  it("falls back to the initial value when stored JSON is corrupted", () => {
    localStorage.setItem("broken", "{not json");
    const { result } = renderHook(() => useLocalStorage("broken", ["fallback"]));
    expect(result.current[0]).toEqual(["fallback"]);
  });
});
