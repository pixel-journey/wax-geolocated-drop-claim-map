import { describe, expect, it } from "vitest";
import { SAMPLE_BOX, boxSpan, insideBox } from "./geo";

describe("span is not the count of microdegrees inside", () => {
  it("the sample box spans 14000000 and contains 14000001", () => {
    expect(boxSpan(SAMPLE_BOX)).toEqual({
      ok: true,
      widthSpan: 14_000_000,
      heightSpan: 8_000_000,
      widthCount: 14_000_001,
      heightCount: 8_000_001,
    });
    expect(insideBox(SAMPLE_BOX.north, SAMPLE_BOX.east, SAMPLE_BOX).inside).toBe(true);
  });

  it("a single point has span 0 and count 1, and a dateline box is inverted", () => {
    const point = { south: 0, north: 0, west: 0, east: 0 };
    expect(boxSpan(point)).toEqual({
      ok: true,
      widthSpan: 0,
      heightSpan: 0,
      widthCount: 1,
      heightCount: 1,
    });
    expect(insideBox(0, 0, point).inside).toBe(true);
    const inverted = boxSpan({
      south: 0,
      north: 0,
      west: 170_000_000,
      east: -170_000_000,
    });
    expect(inverted.ok).toBe(false);
    if (inverted.ok) {
      throw new Error("expected an inverted box to be refused");
    }
    expect(inverted.reason).toBe("the box is inverted");
  });
});
