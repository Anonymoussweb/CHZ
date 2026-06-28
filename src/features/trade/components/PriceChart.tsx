import { useEffect, useRef } from "react";
import {
  createChart,
  ColorType,
  CrosshairMode,
  LineStyle,
  type IChartApi,
  type UTCTimestamp,
} from "lightweight-charts";
import { generateCandles, type Candle } from "../data";

const UP = "#22c55e";
const DOWN = "#ef4444";
const round = (n: number) => Math.round(n * 100) / 100;
const pad = (n: number) => n.toString().padStart(2, "0");
/** Formats a unix-second timestamp as local HH:MM (lightweight-charts is UTC by default). */
const toLocalHM = (t: number) => {
  const d = new Date(t * 1000);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const volColor = (c: Candle) =>
  c.close >= c.open ? "rgba(34,197,94,0.5)" : "rgba(239,68,68,0.5)";

/**
 * Candlestick chart with an overlaid volume histogram and a dashed line at the
 * latest price, rendered with lightweight-charts.
 */
export default function PriceChart() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart: IChartApi = createChart(container, {
      width: container.clientWidth,
      height: container.clientHeight,
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#9ca3af",
        fontSize: 10,
      },
      grid: {
        vertLines: { color: "rgba(255,255,255,0.04)" },
        horzLines: { color: "rgba(255,255,255,0.04)" },
      },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: "rgba(255,255,255,0.06)" },
      localization: {
        timeFormatter: (t: unknown) => toLocalHM(t as number),
      },
      timeScale: {
        borderColor: "rgba(255,255,255,0.06)",
        timeVisible: true,
        secondsVisible: false,
        tickMarkFormatter: (t: unknown) => toLocalHM(t as number),
      },
      handleScale: false,
      handleScroll: false,
    });

    const candles = generateCandles(60);

    const candleSeries = chart.addCandlestickSeries({
      upColor: UP,
      downColor: DOWN,
      wickUpColor: UP,
      wickDownColor: DOWN,
      borderVisible: false,
    });
    candleSeries.setData(
      candles.map(({ time, open, high, low, close }) => ({ time, open, high, low, close }))
    );

    const volumeSeries = chart.addHistogramSeries({
      priceFormat: { type: "volume" },
      priceScaleId: "vol",
    });
    chart.priceScale("vol").applyOptions({
      scaleMargins: { top: 0.82, bottom: 0 },
    });
    volumeSeries.setData(
      candles.map((c) => ({ time: c.time, value: c.volume, color: volColor(c) }))
    );

    let last = candles[candles.length - 1];
    const priceLine = candleSeries.createPriceLine({
      price: last.close,
      color: last.close >= last.open ? UP : DOWN,
      lineStyle: LineStyle.Dashed,
      lineWidth: 1,
      axisLabelVisible: true,
      title: "",
    });

    chart.timeScale().fitContent();

    // ---- Live feed simulation ----------------------------------------
    // Wiggle the most recent candle every second, and start a fresh candle
    // every few seconds, so the chart behaves like a streaming market.
    let tick = 0;
    const feed = setInterval(() => {
      tick += 1;
      const move = (Math.random() - 0.5) * 36;
      const close = round(last.close + move);
      const high = Math.max(last.high, close);
      const low = Math.min(last.low, close);
      const volume = last.volume + Math.round(Math.random() * 60);
      last = { ...last, close, high, low, volume };

      candleSeries.update({ time: last.time, open: last.open, high, low, close });
      volumeSeries.update({ time: last.time, value: volume, color: volColor(last) });
      priceLine.applyOptions({ price: close, color: close >= last.open ? UP : DOWN });

      if (tick % 4 === 0) {
        const open = last.close;
        const c = round(open + (Math.random() - 0.5) * 24);
        const newCandle: Candle = {
          time: (last.time + 60) as UTCTimestamp,
          open,
          high: Math.max(open, c),
          low: Math.min(open, c),
          close: c,
          volume: Math.round(120 + Math.random() * 500),
        };
        candleSeries.update({
          time: newCandle.time,
          open: newCandle.open,
          high: newCandle.high,
          low: newCandle.low,
          close: newCandle.close,
        });
        volumeSeries.update({
          time: newCandle.time,
          value: newCandle.volume,
          color: volColor(newCandle),
        });
        last = newCandle;
        chart.timeScale().scrollToRealTime();
      }
    }, 1000);

    const resizeObserver = new ResizeObserver(() => {
      chart.applyOptions({
        width: container.clientWidth,
        height: container.clientHeight,
      });
    });
    resizeObserver.observe(container);

    return () => {
      clearInterval(feed);
      resizeObserver.disconnect();
      chart.remove();
    };
  }, []);

  return (
    <div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 px-4 pb-1 text-[10px]">
        <span className="text-amber-400">MA5: 259.184K</span>
        <span className="text-sky-400">MA10: 221.503K</span>
        <span className="text-fuchsia-400">MA20: 267.062K</span>
        <span className="text-gray-400">VOLUME: 132.658K</span>
      </div>
      <div ref={containerRef} className="h-[340px] w-full" />
    </div>
  );
}
