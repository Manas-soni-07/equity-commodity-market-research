"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  createChart,
  ColorType,
  IChartApi,
  ISeriesApi,
  CandlestickData as LW_CandlestickData,
  UTCTimestamp,
  CandlestickSeries,
  AreaSeries,
  HistogramSeries,
  LineSeries,
} from "lightweight-charts";
import { CandlestickData } from "@/lib/marketData";

interface TradingViewChartProps {
  data: CandlestickData[];
  chartType?: "candlestick" | "area";
  showVolume?: boolean;
  showSma?: boolean;
  height?: number;
  currencySymbol?: string;
}

export default function TradingViewChart({
  data,
  chartType = "candlestick",
  showVolume = true,
  showSma = true,
  height = 420,
  currencySymbol = "₹",
}: TradingViewChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<any> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<any> | null>(null);
  const smaSeriesRef = useRef<ISeriesApi<any> | null>(null);

  const [hoverData, setHoverData] = useState<{
    time: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume?: number;
  } | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current || !data || data.length === 0) return;

    const container = chartContainerRef.current;

    // Clean up previous chart
    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
    }

    // Initialize Lightweight Chart
    const chart = createChart(container, {
      width: container.clientWidth,
      height: height,
      layout: {
        background: { type: ColorType.Solid, color: "#060d1d" },
        textColor: "#94a3b8",
        fontSize: 11,
        fontFamily: "'Geist Mono', monospace, sans-serif",
      },
      grid: {
        vertLines: { color: "rgba(212, 175, 55, 0.05)" },
        horzLines: { color: "rgba(212, 175, 55, 0.05)" },
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: "#d4af37",
          width: 1,
          style: 3,
          labelBackgroundColor: "#1e293b",
        },
        horzLine: {
          color: "#d4af37",
          width: 1,
          style: 3,
          labelBackgroundColor: "#1e293b",
        },
      },
      rightPriceScale: {
        borderColor: "rgba(212, 175, 55, 0.15)",
        scaleMargins: {
          top: 0.1,
          bottom: showVolume ? 0.22 : 0.1,
        },
      },
      timeScale: {
        borderColor: "rgba(212, 175, 55, 0.15)",
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        vertTouchDrag: false,
      },
    });

    chartRef.current = chart;

    // Convert data to Lightweight Chart format
    const formattedData: LW_CandlestickData[] = data.map((d) => ({
      time: (typeof d.time === "number" ? d.time : Math.floor(new Date(d.time).getTime() / 1000)) as UTCTimestamp,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    if (chartType === "candlestick") {
      const candleSeries = chart.addSeries(CandlestickSeries, {
        upColor: "#10b981",
        downColor: "#f43f5e",
        borderVisible: false,
        wickUpColor: "#10b981",
        wickDownColor: "#f43f5e",
      });
      candleSeries.setData(formattedData);
      seriesRef.current = candleSeries;
    } else {
      const areaSeries = chart.addSeries(AreaSeries, {
        topColor: "rgba(212, 175, 55, 0.4)",
        bottomColor: "rgba(212, 175, 55, 0.01)",
        lineColor: "#d4af37",
        lineWidth: 2,
      });
      const areaData = formattedData.map((d) => ({
        time: d.time,
        value: d.close,
      }));
      areaSeries.setData(areaData);
      seriesRef.current = areaSeries;
    }

    // Add Volume Histogram if enabled
    if (showVolume) {
      const volumeSeries = chart.addSeries(HistogramSeries, {
        color: "#1e3a8a",
        priceFormat: {
          type: "volume",
        },
        priceScaleId: "", // overlay on same pane
      });

      volumeSeries.priceScale().applyOptions({
        scaleMargins: {
          top: 0.8,
          bottom: 0,
        },
      });

      const volumeData = data.map((d) => ({
        time: (typeof d.time === "number" ? d.time : Math.floor(new Date(d.time).getTime() / 1000)) as UTCTimestamp,
        value: d.volume || 1000,
        color: d.close >= d.open ? "rgba(16, 185, 129, 0.35)" : "rgba(244, 63, 94, 0.35)",
      }));

      volumeSeries.setData(volumeData);
      volumeSeriesRef.current = volumeSeries;
    }

    // Add SMA 20-period overlay if enabled
    if (showSma && data.length > 20) {
      const smaSeries = chart.addSeries(LineSeries, {
        color: "#f3e5ab",
        lineWidth: 2,
        title: "SMA 20",
      });

      const period = 20;
      const smaData = [];
      for (let i = period - 1; i < data.length; i++) {
        let sum = 0;
        for (let j = 0; j < period; j++) {
          sum += data[i - j].close;
        }
        smaData.push({
          time: (typeof data[i].time === "number"
            ? data[i].time
            : Math.floor(new Date(data[i].time).getTime() / 1000)) as UTCTimestamp,
          value: parseFloat((sum / period).toFixed(2)),
        });
      }
      smaSeries.setData(smaData);
      smaSeriesRef.current = smaSeries;
    }

    // Crosshair tooltips listener
    chart.subscribeCrosshairMove((param) => {
      if (
        param.point === undefined ||
        !param.time ||
        param.point.x < 0 ||
        param.point.x > container.clientWidth ||
        param.point.y < 0 ||
        param.point.y > height
      ) {
        setHoverData(null);
      } else {
        const currentData = param.seriesData.get(seriesRef.current!);
        if (currentData) {
          const raw = currentData as any;
          const dateStr = new Date((param.time as number) * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });
          setHoverData({
            time: dateStr,
            open: raw.open ?? raw.value,
            high: raw.high ?? raw.value,
            low: raw.low ?? raw.value,
            close: raw.close ?? raw.value,
          });
        }
      }
    });

    chart.timeScale().fitContent();

    // Auto-resize handler
    const resizeObserver = new ResizeObserver((entries) => {
      if (entries.length === 0 || !entries[0].contentRect) return;
      const newRect = entries[0].contentRect;
      chart.applyOptions({ width: newRect.width });
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [data, chartType, showVolume, showSma, height]);

  const latestBar = data && data.length > 0 ? data[data.length - 1] : null;

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-[#060d1d] border border-[#15243e]">
      {/* Live Chart Header Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#091024]/90 border-b border-[#15243e] text-xs font-mono">
        <div className="flex items-center gap-4 text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 font-semibold uppercase tracking-wider">TradingView Engine</span>
          </div>

          {hoverData ? (
            <div className="flex flex-wrap items-center gap-3 text-slate-400">
              <span>
                O: <span className="text-white font-bold">{currencySymbol}{hoverData.open?.toFixed(2)}</span>
              </span>
              <span>
                H: <span className="text-emerald-400 font-bold">{currencySymbol}{hoverData.high?.toFixed(2)}</span>
              </span>
              <span>
                L: <span className="text-rose-400 font-bold">{currencySymbol}{hoverData.low?.toFixed(2)}</span>
              </span>
              <span>
                C: <span className="text-white font-bold">{currencySymbol}{hoverData.close?.toFixed(2)}</span>
              </span>
            </div>
          ) : latestBar ? (
            <div className="flex flex-wrap items-center gap-3 text-slate-400">
              <span>
                O: <span className="text-white font-medium">{currencySymbol}{latestBar.open?.toFixed(2)}</span>
              </span>
              <span>
                H: <span className="text-emerald-400 font-medium">{currencySymbol}{latestBar.high?.toFixed(2)}</span>
              </span>
              <span>
                L: <span className="text-rose-400 font-medium">{currencySymbol}{latestBar.low?.toFixed(2)}</span>
              </span>
              <span>
                C: <span className="text-white font-medium">{currencySymbol}{latestBar.close?.toFixed(2)}</span>
              </span>
            </div>
          ) : null}
        </div>

        {showSma && (
          <div className="flex items-center gap-2 text-[11px] text-[#f3e5ab]">
            <span className="inline-block w-3 h-0.5 bg-[#f3e5ab]" />
            <span>SMA 20 Trendline</span>
          </div>
        )}
      </div>

      {/* Chart Canvas Container */}
      <div ref={chartContainerRef} className="w-full relative" />
    </div>
  );
}
