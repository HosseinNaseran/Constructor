import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { timeAgo } from "./time";

describe("timeAgo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-17T12:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("returns the given label for very recent times", () => {
    expect(timeAgo("2026-12-17T11:59:30Z", "en", "just now")).toBe("just now");
  });

  it("formats minutes, hours and days relatively", () => {
    expect(timeAgo("2026-12-17T11:45:00Z")).toBe("15 minutes ago");
    expect(timeAgo("2026-12-17T09:00:00Z")).toBe("3 hours ago");
    expect(timeAgo("2026-12-16T12:00:00Z")).toBe("yesterday");
  });
});
