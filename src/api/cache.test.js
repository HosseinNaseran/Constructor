import { afterEach, describe, expect, it, vi } from "vitest";
import { cached } from "./cache";

afterEach(() => vi.useRealTimers());

describe("cached", () => {
  it("shares one in-flight request and serves later calls from cache", async () => {
    const fetcher = vi.fn().mockResolvedValue(42);
    const [a, b] = await Promise.all([cached("k1", 1000, fetcher), cached("k1", 1000, fetcher)]);
    expect([a, b]).toEqual([42, 42]);

    await cached("k1", 1000, fetcher);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("fetches again after the ttl expires", async () => {
    vi.useFakeTimers();
    const fetcher = vi.fn().mockResolvedValue("v");
    await cached("k2", 1000, fetcher);
    vi.advanceTimersByTime(1001);
    await cached("k2", 1000, fetcher);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("does not cache failures", async () => {
    const fetcher = vi.fn().mockRejectedValueOnce(new Error("boom")).mockResolvedValueOnce("ok");
    await expect(cached("k3", 1000, fetcher)).rejects.toThrow("boom");
    await expect(cached("k3", 1000, fetcher)).resolves.toBe("ok");
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
