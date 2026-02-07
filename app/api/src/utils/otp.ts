export function generateOtpCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000)); // 6 digits
}

export function calcOtpExpiresAt(expiresMinutes: number): number {
  return Date.now() + expiresMinutes * 60 * 1000;
}
