import { describe, expect, it } from "vitest";
import {
  EMAIL_MAX_LENGTH,
  isValidEmail,
  normalizeEmail,
  normalizeSource,
} from "./waitlist";

describe("waitlist helpers", () => {
  it("normalizes email casing and whitespace", () => {
    expect(normalizeEmail("  Agent@Example.COM ")).toBe("agent@example.com");
  });

  it("rejects malformed emails", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("agent")).toBe(false);
    expect(isValidEmail("agent@example")).toBe(false);
    expect(isValidEmail("agent @example.com")).toBe(false);
  });

  it("accepts a standard email", () => {
    expect(isValidEmail("agent@example.com")).toBe(true);
  });

  it("rejects addresses over the database limit", () => {
    expect(isValidEmail(`${"a".repeat(EMAIL_MAX_LENGTH)}@example.com`)).toBe(
      false,
    );
  });

  it("normalizes and bounds source values", () => {
    expect(normalizeSource(undefined)).toBe("landing-page");
    expect(normalizeSource("  hero  ")).toBe("hero");
    expect(normalizeSource("x".repeat(100))).toHaveLength(80);
  });
});
