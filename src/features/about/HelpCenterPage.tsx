import { useMemo, useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";

interface Faq {
  question: string;
  answer: string;
}

const FAQS: Faq[] = [
  {
    question: "About Official Accounts And Demo Accounts",
    answer:
      "A full account can use all the online features of the platform, a demo account can only use some of the platform's features in a limited way, and cannot use liquidity mining for revenue, as well as the ability to charge and withdraw coins. (Demo accounts can receive fixed virtual funds once a month on the 1st)",
  },
  {
    question: "What Is Transaction Volume?",
    answer:
      "According to the relevant provisions of the anti-money laundering law, each exchange needs to price control, and needs to complete a certain amount of transactions before withdrawing coins to avoid users using the exchange to launder money! For example, if you charge 10000U, the transaction amount must reach the relevant regulations!",
  },
  {
    question: "Why Do We Need To Transfer Funds?",
    answer:
      "In order to protect the independence of your funds between the various accounts and to facilitate reasonable risk control, the accounts of the major trading modules are hereby divided. A transfer is the process of converting assets between trading accounts.",
  },
  {
    question: "What Are Futures?",
    answer:
      "Futures, for short, are a form of trading across time. By entering into a contract, buyers and sellers agree to take delivery of a specified quantity of spot at a specified time, price and other trading conditions. Futures are usually traded on a futures exchange in standardized contracts. The assets traded are usually commodities or financial instruments. The predetermined price at which the parties agree to buy and sell an asset is called the forward price.",
  },
  {
    question: "Why Does The Amount Of Assets After Conversion Change?",
    answer:
      "The conversion in assets is calculated as the current value of digital currency holdings converted to U.S. dollars, and changes as the price of digital assets fluctuates; the amount of your digital assets does not change.",
  },
  {
    question: "Why Do We Need Real-Name Authentication?",
    answer:
      "For the safety of your funds, we restrict the association of your receiving account with your current account real name information.",
  },
  {
    question: "What Is Frozen Assets?",
    answer:
      "The freezing of assets means that when you make a transaction or withdrawal operation, the process is not fully completed and the current assets are temporarily escrowed by the system and cannot be freely disposed by you, it does not mean that you have lost this asset or there is an abnormality in the asset, please rest assured.",
  },
  {
    question: "What Are The Rules Of Futures Trading?",
    answer:
      "Participate in trading by predicting the next price movement (up or down) of the current trading pair. The settlement does not calculate the magnitude of the increase or decrease, but only the result of the gain or loss. The percentage of profit for settlement varies for different delivery times, and the profit will be accurately displayed in the trading interface.",
  },
];

export default function HelpCenterPage() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const results = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = FAQS.map((faq, index) => ({ faq, index }));
    if (!term) return list;
    return list.filter(({ faq }) => faq.question.toLowerCase().includes(term));
  }, [search]);

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Help Center" transparent />

      <div className="px-4 pb-3 pt-1">
        <div className="flex items-center gap-2 rounded-full bg-[#2a2206] px-4 py-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="search"
            className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none"
          />
          <Search size={18} className="shrink-0 text-gold" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-10">
        {results.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">No results found.</p>
        ) : (
          results.map(({ faq, index }) => {
            const open = openIndex === index;
            return (
              <div key={index} className="border-b border-white/10">
                <button
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center gap-3 py-4 text-left"
                >
                  <span className="shrink-0 text-sm font-bold text-gold">{index + 1}</span>
                  <span className="flex-1 text-sm font-bold text-white">{faq.question}</span>
                  <ChevronRight
                    size={18}
                    className={["shrink-0 text-gray-400 transition-transform", open ? "rotate-90" : ""].join(" ")}
                  />
                </button>
                {open && (
                  <p className="pb-4 pl-6 pr-2 text-sm leading-relaxed text-gray-300">{faq.answer}</p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
