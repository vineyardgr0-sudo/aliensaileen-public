import { describe, expect, it } from "vitest";
import { safeRedirect } from "@/lib/auth/safeRedirect";

describe("safeRedirect", () => {
  it.each(["/learn", "/dashboard"])("accepts internal path %s", (path) => {
    expect(safeRedirect(path)).toBe(path);
  });

  it.each([
    "//evil.com",
    "https://evil.com",
    "\\evil.com",
    "%2F%2Fevil.com",
    "%5C%5Cevil.com",
    "https%3A%2F%2Fevil.com",
    "@evil.com",
    "%E0%A4%A",
  ])("rejects unsafe redirect %s", (path) => {
    expect(safeRedirect(path)).toBe("/");
  });
});

