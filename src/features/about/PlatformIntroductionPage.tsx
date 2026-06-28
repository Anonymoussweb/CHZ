import { TrendingUp } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";

const PARAGRAPHS = [
  "CHZBIT Exchange Is A Professional Cryptocurrency Trading Platform For Global Digital Asset Investors, Focusing On Providing Users With Safe, Efficient, And Convenient Blockchain Asset Trading And Investment Services. It Is Committed To Discovering High-Quality Digital Assets And Innovative Blockchain Investment Opportunities Worldwide. Currently, The Platform Offers Trading And Asset Management Services For A Variety Of Mainstream Cryptocurrencies And Popular Digital Assets, Meeting The Diverse Investment Needs Of Global Users.",
  "Headquartered In The United States, CHZBIT Exchange Has An International Professional Team Responsible For Global Market Operations And Technology Management. The Platform's Business Covers More Than 130 Countries And Regions Worldwide, With Independent Operation Centers And Customer Service Teams In Singapore, South Korea, And Hong Kong, Continuously Driving Its Global Strategic Layout.",
  "As One Of The World's Leading Blockchain Digital Asset Financial Service Platforms, CHZBIT Exchange Maintains An Industry-Leading Position In Technology Research And Development, Security And Risk Control, Matching Trading Systems, And User Asset Management. The Platform Employs Multiple Security Protection Mechanisms And An Advanced Risk Control System To Comprehensively Protect User Asset Security And Transaction Stability.",
  "Meanwhile, CHZBIT Exchange Continuously Optimizes Its Product Ecosystem And Trading Experience, Covering Multiple Areas Such As Spot Trading, Digital Asset Management, And Blockchain Financial Services. It Is Committed To Building A Professional, Secure, And Trustworthy Global Cryptocurrency Investment Platform, Providing Global Users With A More Transparent And Efficient Digital Financial Service Experience.",
];

export default function PlatformIntroductionPage() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Platform Introduction" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-12 pt-2">
        <h2 className="text-xl font-bold text-white">About Us</h2>
        <div className="mt-4 h-px w-full bg-white/10" />

        {/* Illustration */}
        <div className="my-6 flex justify-center">
          <div className="grid h-28 w-28 place-items-center rounded-2xl bg-gradient-to-br from-gold-light/20 to-gold/10">
            <TrendingUp size={56} className="text-gold" strokeWidth={2.5} />
          </div>
        </div>

        <div className="space-y-6">
          {PARAGRAPHS.map((text, i) => (
            <p key={i} className="text-sm font-semibold leading-relaxed text-white/90">
              {text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
