import { ChevronRight, ChevronLeft } from "lucide-react";
import {
  HISTORY_DATE_RANGE,
  HISTORICAL_ORDERS,
  type HistoricalOrder,
} from "../data";

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className="font-semibold text-white">{label}</dt>
      <dd className={highlight ? "text-green-500" : "text-gray-400"}>{value}</dd>
    </div>
  );
}

function OrderCard({ order }: { order: HistoricalOrder }) {
  return (
    <div className="rounded-xl border border-white/10 p-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <span
          className={[
            "text-base font-bold",
            order.direction === "PUT" ? "text-red-500" : "text-green-500",
          ].join(" ")}
        >
          {order.direction}
        </span>
        <span className="text-base font-bold text-white">{order.symbol}</span>
        <span className="text-sm text-gray-400">{order.duration}</span>
      </div>

      <dl className="mt-3 space-y-2.5 text-sm">
        <Row label="Time Period" value={order.timePeriod} />
        <Row label="Profit And Loss" value={order.profitAndLoss} highlight />
        <Row label="Rate Of Return" value={order.rateOfReturn} highlight />
        <Row label="Order Quantity" value={order.orderQuantity} />
        <Row label="The Number Of Transactions" value={order.transactions} />
        <Row label="Opening Price" value={order.openingPrice} />
        <Row label="Settlement Price" value={order.settlementPrice} />
        <Row label="Order Time" value={order.orderTime} />
      </dl>
    </div>
  );
}

/**
 * Historical orders list with a date-range selector and pagination.
 */
export default function HistoricalOrders() {
  return (
    <div className="space-y-4 pt-4">
      <button className="flex w-full items-center justify-between rounded-lg bg-white/5 px-4 py-3 text-sm text-white">
        {HISTORY_DATE_RANGE}
        <ChevronRight size={18} className="text-gray-400" />
      </button>

      {HISTORICAL_ORDERS.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}

      <div className="flex items-center justify-center gap-6 py-2 text-sm text-gray-400">
        <button aria-label="Previous page" className="text-gray-500">
          <ChevronLeft size={18} />
        </button>
        <span className="font-semibold text-white">1</span>
        <button aria-label="Next page" className="text-gray-500">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
