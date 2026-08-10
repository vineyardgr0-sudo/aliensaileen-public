import { describe, expect, it } from "vitest";
import { getSampleExpression } from "@/lib/lessons";

describe("relationship-based example", () => {
  it("returns a distinct expression for each relationship", () => {
    const friend = getSampleExpression("friend").korean;
    const manager = getSampleExpression("manager").korean;
    const partner = getSampleExpression("partner").korean;

    expect(new Set([friend, manager, partner]).size).toBe(3);
  });
});

