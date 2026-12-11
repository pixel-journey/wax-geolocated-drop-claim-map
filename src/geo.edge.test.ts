import { describe, expect, it } from "vitest";
import { SAMPLE_BOX, insideBox, isOnEdge } from "./geo";

describe("isOnEdge", () => {
  it("is true on the south bound and false inside", () => {
    expect(insideBox(36_000_000, 0, SAMPLE_BOX).inside).toBe(true);
    expect(isOnEdge(36_000_000, 0, SAMPLE_BOX)).toEqual({ ok: true, onEdge: true });
    expect(isOnEdge(40_000_000, 0, SAMPLE_BOX)).toEqual({ ok: true, onEdge: false });
  });
});
