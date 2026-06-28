/**
 * App-wide constants and shared helpers.
 */

/** Single source of truth for the user's available balance. */
export const totalAmount = 0;

/**
 * Handling fee per the withdrawal "Important Notice":
 *   - 20 USDT for amounts within 100 USDT
 *   - 20% of the amount for anything above 100 USDT
 */
export function calcHandlingFee(amount: number): number {
  if (!amount || amount <= 0) return 0;
  return amount > 100 ? amount * 0.2 : 20;
}
