import { describe, expect, it } from "vitest";
import { validateIdentity } from "./validation";

describe("validateIdentity", () => {
  it("accepts a name and class", () => {
    expect(validateIdentity("Siti Aminah", "V A")).toEqual({});
  });

  it("requires both fields with friendly messages", () => {
    const errors = validateIdentity("  ", "");
    expect(errors.fullName).toMatch(/nama lengkapmu/);
    expect(errors.className).toMatch(/kelasmu/);
  });

  it("rejects names without letters or too short", () => {
    expect(validateIdentity("12345", "V").fullName).toBeDefined();
    expect(validateIdentity("A", "V").fullName).toBeDefined();
  });
});
