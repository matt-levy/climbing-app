export type AuthField = "name" | "email" | "password";

export function validateAuthField(field: AuthField, value: string): string | null {
  if (field === "name") {
    if (!value.trim()) return "Enter your display name.";
    if (value.trim().length > 80) return "Use 80 characters or fewer.";
  }
  if (field === "email") {
    const email = value.trim();
    if (!email) return "Enter your email address.";
    if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  }
  if (field === "password") {
    if (!value) return "Enter your password.";
    if (value.length < 8 || value.length > 128) return "Use 8 to 128 characters.";
  }
  return null;
}
