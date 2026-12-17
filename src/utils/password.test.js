import { describe, expect, it } from "vitest";
import { getPasswordRules, isStrongPassword } from "./password";

describe("isStrongPassword", () => {
  it("accepts a password meeting every rule", () => {
    expect(isStrongPassword("Abcdef1!")).toBe(true);
  });

  it.each([
    ["too short", "Abcde1!"],
    ["too long", "Aa1!" + "a".repeat(29)],
    ["no uppercase", "abcdefg1!"],
    ["no lowercase", "ABCDEFG1!"],
    ["no number", "Abcdefgh!"],
    ["no symbol", "Abcdefg12"],
  ])("rejects a password that is %s", (_, password) => {
    expect(isStrongPassword(password)).toBe(false);
  });
});

describe("getPasswordRules", () => {
  it("exposes translation keys and validity per rule", () => {
    const rules = getPasswordRules("abc");
    expect(rules.map((r) => r.key)).toEqual([
      "pwRuleMin",
      "pwRuleMax",
      "pwRuleCase",
      "pwRuleSymbol",
      "pwRuleNumber",
    ]);
    expect(rules.find((r) => r.key === "pwRuleMax").valid).toBe(true);
    expect(rules.find((r) => r.key === "pwRuleMin").valid).toBe(false);
  });
});
