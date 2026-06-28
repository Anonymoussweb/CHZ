import TradeHeader from "./components/TradeHeader";
import TimeframeTabs from "./components/TimeframeTabs";
import PriceChart from "./components/PriceChart";
import OrderForm from "./components/OrderForm";
import OrderTabs from "./components/OrderTabs";

/**
 * Trade tab: delivery trading screen with price chart and order entry.
 */
export default function TradePage() {
  return (
    <div className="min-h-full bg-ink">
      <TradeHeader />
      <TimeframeTabs />
      <PriceChart />
      <OrderForm />
      <OrderTabs />
    </div>
  );
}
