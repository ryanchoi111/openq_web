export const EMAIL_MAX_LENGTH = 254;

export function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > EMAIL_MAX_LENGTH) {
    return false;
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function normalizeSource(value: unknown): string {
  if (typeof value !== "string") {
    return "landing-page";
  }

  const source = value.trim().slice(0, 80);
  return source || "landing-page";
}
