export const getPasswordRules = (pw) => [
  { key: "pwRuleMin", valid: pw.length >= 8 },
  { key: "pwRuleMax", valid: pw.length <= 32 },
  { key: "pwRuleCase", valid: /[a-z]/.test(pw) && /[A-Z]/.test(pw) },
  { key: "pwRuleSymbol", valid: /[!@#$%^&*(),.?":{}|<>]/.test(pw) },
  { key: "pwRuleNumber", valid: /\d/.test(pw) },
];

export const isStrongPassword = (pw) => getPasswordRules(pw).every((r) => r.valid);