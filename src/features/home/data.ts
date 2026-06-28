/**
 * Static content for the Home screen. Swapping this out for an API response
 * later only requires changing this file (and the fetching logic).
 */

export interface Stat {
  value: string;
  label: string;
}

export interface Feature {
  index: string;
  title: string;
  description: string;
}

export interface NewsArticle {
  id: string;
  date: string;
  title: string;
  image: string;
}

export const HERO_COINS = ["BTC", "ETH", "AAVE", "DOGE", "NEIAR"];

export const NOTICE_TEXT =
  "Due To System Risk Control And Security Audit Requirements...";

export const STATS: Stat[] = [
  { value: "10.2M+", label: "Global Users" },
  { value: "90+", label: "Supported Countries" },
  { value: "$365B+", label: "Quarterly Trading Volume" },
  { value: "$5B+", label: "Daily Trading Volume" },
];

export const FEATURES: Feature[] = [
  {
    index: "01",
    title: "Start Your On-Chain Journey",
    description:
      "Copy Trading With Top Traders Or Lead Your Own Trades, Easily Increase Your Income!",
  },
  {
    index: "02",
    title: "On-Chain Transactions",
    description:
      "Robust Cloud Data Security Protects Your On-Chain Transaction Security.",
  },
  {
    index: "03",
    title: "Gold And Forex Trading",
    description:
      "Gold Can Serve As A Source Of Diversification For Investment Risk And Can Also Generate Risk-Adjusted Returns During Periods Of Market Fluctuation.",
  },
];

export const NEWS: NewsArticle[] = [
  {
    id: "n1",
    date: "2026-06-08",
    title: "Bitcoin Rises As Investors Focus On Long-Term Demand Drivers.",
    image:
      "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?auto=format&fit=crop&w=800&q=70",
  },
  {
    id: "n2",
    date: "2026-06-07",
    title: "Euro Holds Steady As Markets Weigh Central Bank Policy Moves.",
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=800&q=70",
  },
  {
    id: "n3",
    date: "2026-06-05",
    title: "Ethereum Network Activity Climbs To A New Monthly High.",
    image:
      "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?auto=format&fit=crop&w=800&q=70",
  },
];
