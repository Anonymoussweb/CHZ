import { totalAmount } from "@/utils/constants";

/**
 * Static content for the My Assets screen. Swap for live wallet/account data
 * later — only this file changes.
 */

export interface AssetSummary {
  valuation: string;
  currency: string;
  approxUsd: string;
  todayEarnings: string;
}

export const ASSET_SUMMARY: AssetSummary = {
  valuation: totalAmount.toFixed(2),
  currency: "USD",
  approxUsd: totalAmount.toFixed(2),
  todayEarnings: "0",
};

export interface Account {
  key: string;
  name: string;
  balance: string;
}

export const ACCOUNTS: Account[] = [
  { key: "exchange", name: "Exchange", balance: "1337.18" },
  { key: "trade", name: "Trade", balance: "0.00" },
  { key: "perpetual", name: "Perpetual", balance: "0.00" },
];

export type WithdrawalStatus = "Processing" | "Disbursed" | "Failed";

export interface WithdrawalRecord {
  id: string;
  orderNo: string;
  amount: string;
  handlingFee: string;
  actualAmount: string;
  network: string;
  address: string;
  status: WithdrawalStatus;
  time: string;
}

export const WITHDRAWAL_FEE_RATE = 0.4;

export const WITHDRAWAL_RECORDS: WithdrawalRecord[] = [
  {
    id: "1329",
    orderNo: "1329",
    amount: "1329.00",
    // 40% handling fee deducted from the amount (1329 * 0.4 = 531.60).
    handlingFee: "531.60",
    actualAmount: "797.40",
    network: "TRC20",
    address: "TQn9Y2khEsLJW1ChVWFMSMeRDow5Kcbk1V",
    status: "Disbursed",
    time: "2026-06-28 01:42:11",
  },
];

export const getWithdrawalRecord = (id: string): WithdrawalRecord | undefined =>
  WITHDRAWAL_RECORDS.find((r) => r.id === id);

export const WITHDRAWAL_STATUS_STYLES: Record<WithdrawalStatus, string> = {
  Processing: "text-amber-400",
  Disbursed: "text-green-500",
  Failed: "text-rose-500",
};
