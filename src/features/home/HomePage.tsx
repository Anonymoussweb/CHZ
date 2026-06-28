import Header from "@/components/layout/Header";
import HeroSection from "./components/HeroSection";
import NoticeBar from "./components/NoticeBar";
import StatsSection from "./components/StatsSection";
import FeaturesSection from "./components/FeaturesSection";
import NewsSection from "./components/NewsSection";

/**
 * Home tab — assembled from independent, self-contained sections so each
 * block can be reordered, reused, or wired to real data in isolation.
 */
export default function HomePage() {
  return (
    <div>
      <Header />
      <HeroSection />
      <NoticeBar />
      <StatsSection />
      <FeaturesSection />
      <NewsSection />
    </div>
  );
}
