export interface MarketAsset {
  id: string;
  symbol: string;
  name: string;
  category: "Indices" | "Stocks" | "Commodities" | "Forex";
  exchange: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  open: number;
  volume: string;
  currency: string;
  unit?: string;
  trend: "Bullish" | "Bearish" | "Neutral";
  support: string;
  resistance: string;
  description: string;
}

export interface CandlestickData {
  time: string | number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface MarketPulseData {
  trend: {
    status: "Bullish" | "Bearish" | "Neutral";
    strength: number; // 0 - 100
    description: string;
  };
  breadth: {
    advances: number;
    declines: number;
    unchanged: number;
    advanceDeclineRatio: number;
  };
  volatility: {
    vixValue: number;
    vixChange: number;
    vixPercent: number;
    status: "Low" | "Moderate" | "Elevated" | "High";
  };
  topGainers: Array<{ symbol: string; name: string; price: number; changePercent: number }>;
  topLosers: Array<{ symbol: string; name: string; price: number; changePercent: number }>;
  highsLows52W: {
    highsCount: number;
    lowsCount: number;
  };
}

export const INITIAL_ASSETS: MarketAsset[] = [
  {
    id: "nifty50",
    symbol: "NIFTY 50",
    name: "Nifty 50 Index",
    category: "Indices",
    exchange: "NSE",
    price: 25182.40,
    change: 148.60,
    changePercent: 0.59,
    high: 25240.80,
    low: 25090.10,
    open: 25110.00,
    volume: "382.4M",
    currency: "₹",
    trend: "Bullish",
    support: "24,950 / 24,800",
    resistance: "25,350 / 25,500",
    description: "Benchmark Indian Equity Index tracking the 50 largest and most liquid Indian securities.",
  },
  {
    id: "sensex",
    symbol: "SENSEX",
    name: "BSE Sensex 30",
    category: "Indices",
    exchange: "BSE",
    price: 82450.20,
    change: 472.10,
    changePercent: 0.58,
    high: 82610.50,
    low: 82120.00,
    open: 82180.00,
    volume: "194.2M",
    currency: "₹",
    trend: "Bullish",
    support: "81,800 / 81,300",
    resistance: "82,900 / 83,400",
    description: "Oldest stock index in India comprising 30 prominent blue-chip companies.",
  },
  {
    id: "banknifty",
    symbol: "BANK NIFTY",
    name: "Nifty Bank Index",
    category: "Indices",
    exchange: "NSE",
    price: 54230.15,
    change: 385.40,
    changePercent: 0.72,
    high: 54410.00,
    low: 53980.50,
    open: 54020.00,
    volume: "210.8M",
    currency: "₹",
    trend: "Bullish",
    support: "53,600 / 53,200",
    resistance: "54,650 / 55,000",
    description: "Cap-weighted index of the most liquid and large Indian banking stocks.",
  },
  {
    id: "niftyit",
    symbol: "NIFTY IT",
    name: "Nifty IT Index",
    category: "Indices",
    exchange: "NSE",
    price: 41820.50,
    change: 260.80,
    changePercent: 0.63,
    high: 42050.00,
    low: 41600.00,
    open: 41680.00,
    volume: "88.4M",
    currency: "₹",
    trend: "Bullish",
    support: "41,200 / 40,800",
    resistance: "42,400 / 42,900",
    description: "Index tracking the performance of the leading Indian Information Technology companies.",
  },
  {
    id: "niftymidcap",
    symbol: "NIFTY MIDCAP",
    name: "Nifty Midcap 100",
    category: "Indices",
    exchange: "NSE",
    price: 58640.75,
    change: 412.30,
    changePercent: 0.71,
    high: 58850.00,
    low: 58310.00,
    open: 58350.00,
    volume: "142.1M",
    currency: "₹",
    trend: "Bullish",
    support: "57,900 / 57,400",
    resistance: "59,200 / 59,600",
    description: "Index capturing the performance of the mid-capitalized segment of the Indian stock market.",
  },
  {
    id: "gold",
    symbol: "GOLD",
    name: "Gold 999 10g",
    category: "Commodities",
    exchange: "MCX",
    price: 75420.00,
    change: 320.00,
    changePercent: 0.43,
    high: 75680.00,
    low: 75150.00,
    open: 75200.00,
    volume: "18.4K Lots",
    currency: "₹",
    unit: "/ 10g",
    trend: "Bullish",
    support: "74,800 / 74,200",
    resistance: "76,100 / 76,800",
    description: "Precious metal benchmark reflecting bullion demand and global inflation hedge dynamics.",
  },
  {
    id: "silver",
    symbol: "SILVER",
    name: "Silver 1kg",
    category: "Commodities",
    exchange: "MCX",
    price: 91240.00,
    change: 980.00,
    changePercent: 1.09,
    high: 91650.00,
    low: 90400.00,
    open: 90500.00,
    volume: "24.1K Lots",
    currency: "₹",
    unit: "/ kg",
    trend: "Bullish",
    support: "89,500 / 88,200",
    resistance: "92,500 / 94,000",
    description: "Industrial and precious metal hybrid experiencing structural green-energy demand.",
  },
  {
    id: "crudeoil",
    symbol: "CRUDE OIL",
    name: "Crude Oil WTI / MCX",
    category: "Commodities",
    exchange: "MCX",
    price: 6480.00,
    change: -28.00,
    changePercent: -0.43,
    high: 6540.00,
    low: 6445.00,
    open: 6515.00,
    volume: "32.6K Lots",
    currency: "₹",
    unit: "/ bbl",
    trend: "Neutral",
    support: "6,350 / 6,220",
    resistance: "6,620 / 6,780",
    description: "Global energy commodity influenced by OPEC+ supply discipline and global macro demand.",
  },
  {
    id: "reliance",
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    category: "Stocks",
    exchange: "NSE",
    price: 3042.80,
    change: 48.20,
    changePercent: 1.61,
    high: 3058.00,
    low: 2998.50,
    open: 3005.00,
    volume: "9.2M",
    currency: "₹",
    trend: "Bullish",
    support: "2,980 / 2,920",
    resistance: "3,100 / 3,180",
    description: "Diversified energy, retail, telecom conglomerate with heavy index weighting.",
  },
  {
    id: "hdfcbank",
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    category: "Stocks",
    exchange: "NSE",
    price: 1684.50,
    change: 14.30,
    changePercent: 0.86,
    high: 1692.00,
    low: 1672.10,
    open: 1675.00,
    volume: "14.8M",
    currency: "₹",
    trend: "Neutral",
    support: "1,640 / 1,610",
    resistance: "1,720 / 1,760",
    description: "India's largest private sector banking leader driving institutional flow.",
  },
  {
    id: "tatamotors",
    symbol: "TATAMOTORS",
    name: "Tata Motors Ltd",
    category: "Stocks",
    exchange: "NSE",
    price: 1092.40,
    change: 36.80,
    changePercent: 3.49,
    high: 1104.00,
    low: 1062.00,
    open: 1065.00,
    volume: "18.2M",
    currency: "₹",
    trend: "Bullish",
    support: "1,040 / 1,000",
    resistance: "1,120 / 1,180",
    description: "Global automotive powerhouse leading EV transition and commercial vehicles.",
  },
  {
    id: "usdinr",
    symbol: "USD/INR",
    name: "US Dollar / Indian Rupee",
    category: "Forex",
    exchange: "NSE-FX",
    price: 83.84,
    change: -0.06,
    changePercent: -0.07,
    high: 83.92,
    low: 83.81,
    open: 83.89,
    volume: "4.1B",
    currency: "₹",
    trend: "Neutral",
    support: "83.65 / 83.45",
    resistance: "84.05 / 84.20",
    description: "Key currency pair reflecting cross-border capital flows and central bank interventions.",
  },
  {
    id: "dxy",
    symbol: "DXY",
    name: "US Dollar Index",
    category: "Forex",
    exchange: "ICE",
    price: 101.45,
    change: -0.28,
    changePercent: -0.27,
    high: 101.85,
    low: 101.32,
    open: 101.72,
    volume: "--",
    currency: "$",
    trend: "Bearish",
    support: "100.80 / 100.20",
    resistance: "102.20 / 102.80",
    description: "Global reserve currency benchmark measuring USD against a basket of major world currencies.",
  },
  {
    id: "naturalgas",
    symbol: "NATURAL GAS",
    name: "Natural Gas MCX",
    category: "Commodities",
    exchange: "MCX",
    price: 198.40,
    change: 4.80,
    changePercent: 2.48,
    high: 202.10,
    low: 194.20,
    open: 195.00,
    volume: "41.5K Lots",
    currency: "₹",
    unit: "/ mmBtu",
    trend: "Bullish",
    support: "190.00 / 184.00",
    resistance: "206.00 / 215.00",
    description: "Volatile energy commodity driven by weather forecasts, LNG exports, and inventory reports.",
  },
];

export const MARKET_PULSE_SNAPSHOT: MarketPulseData = {
  trend: {
    status: "Bullish",
    strength: 78,
    description: "Structural accumulation ongoing above 20-day exponential moving averages across benchmark indices.",
  },
  breadth: {
    advances: 1428,
    declines: 742,
    unchanged: 84,
    advanceDeclineRatio: 1.92,
  },
  volatility: {
    vixValue: 12.84,
    vixChange: -0.42,
    vixPercent: -3.17,
    status: "Low",
  },
  topGainers: [
    { symbol: "TATAMOTORS", name: "Tata Motors", price: 1092.40, changePercent: 3.49 },
    { symbol: "NATURAL GAS", name: "Natural Gas MCX", price: 198.40, changePercent: 2.48 },
    { symbol: "RELIANCE", name: "Reliance Ind", price: 3042.80, changePercent: 1.61 },
    { symbol: "SILVER", name: "Silver MCX 1kg", price: 91240.00, changePercent: 1.09 },
  ],
  topLosers: [
    { symbol: "CRUDE OIL", name: "Crude Oil MCX", price: 6480.00, changePercent: -0.43 },
    { symbol: "INFY", name: "Infosys Ltd", price: 1840.20, changePercent: -0.38 },
    { symbol: "DXY", name: "US Dollar Index", price: 101.45, changePercent: -0.27 },
    { symbol: "USD/INR", name: "USD/INR FX", price: 83.84, changePercent: -0.07 },
  ],
  highsLows52W: {
    highsCount: 148,
    lowsCount: 12,
  },
};

/**
 * Generates realistic candlestick chart series based on base price, trend, and timeframe
 */
export function generateCandlestickHistory(
  basePrice: number,
  timeframe: "1D" | "1W" | "1M" | "1Y",
  trend: "Bullish" | "Bearish" | "Neutral" = "Bullish"
): CandlestickData[] {
  const barsCount = timeframe === "1D" ? 60 : timeframe === "1W" ? 75 : timeframe === "1M" ? 90 : 120;
  const volatility = basePrice * 0.004;
  const trendFactor = trend === "Bullish" ? 0.0008 : trend === "Bearish" ? -0.0008 : 0.0001;
  
  const result: CandlestickData[] = [];
  const now = Math.floor(Date.now() / 1000);
  const intervalSeconds =
    timeframe === "1D" ? 300 : timeframe === "1W" ? 1800 : timeframe === "1M" ? 7200 : 86400;

  let currentClose = basePrice * (1 - trendFactor * barsCount * 0.7);

  for (let i = 0; i < barsCount; i++) {
    const timestamp = now - (barsCount - i) * intervalSeconds;
    
    // Cycle variations & noise
    const noise = (Math.random() - 0.48) * volatility;
    const stepTrend = basePrice * trendFactor;
    
    const open = currentClose;
    const close = Math.max(basePrice * 0.5, open + noise + stepTrend);
    const high = Math.max(open, close) + Math.random() * volatility * 0.6;
    const low = Math.min(open, close) - Math.random() * volatility * 0.6;
    const volume = Math.floor(Math.random() * 50000 + 10000);

    result.push({
      time: timestamp,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
    });

    currentClose = close;
  }

  // Ensure last bar close matches the basePrice closely
  if (result.length > 0) {
    const lastBar = result[result.length - 1];
    lastBar.close = basePrice;
    lastBar.high = Math.max(lastBar.high, basePrice);
    lastBar.low = Math.min(lastBar.low, basePrice);
  }

  return result;
}

export interface TerminalSignal {
  id: string;
  time: string;
  symbol: string;
  type: "BREAKOUT" | "SUPPORT TEST" | "MOMENTUM" | "HARMONIC" | "VOLUME SPIKE";
  bias: "BULLISH" | "BEARISH" | "NEUTRAL";
  price: string;
  target: string;
  stopLoss: string;
  rationale: string;
  confidence: number;
}

export const REALTIME_SIGNALS: TerminalSignal[] = [
  {
    id: "sig-1",
    time: "14:42:10",
    symbol: "NIFTY 50",
    type: "BREAKOUT",
    bias: "BULLISH",
    price: "25,182.40",
    target: "25,350",
    stopLoss: "25,080",
    rationale: "Ascending triangle breakout on 15M timeframe supported by institutional volume expansion.",
    confidence: 88,
  },
  {
    id: "sig-2",
    time: "14:38:05",
    symbol: "GOLD (MCX)",
    type: "MOMENTUM",
    bias: "BULLISH",
    price: "75,420",
    target: "76,100",
    stopLoss: "74,900",
    rationale: "Holding above critical 50-EMA support with bullish MACD histogram divergence.",
    confidence: 92,
  },
  {
    id: "sig-3",
    time: "14:29:40",
    symbol: "TATAMOTORS",
    type: "VOLUME SPIKE",
    bias: "BULLISH",
    price: "1,092.40",
    target: "1,140",
    stopLoss: "1,065",
    rationale: "Institutional block absorption detected above ₹1,080 swing high pivot.",
    confidence: 85,
  },
  {
    id: "sig-4",
    time: "14:15:22",
    symbol: "CRUDE OIL",
    type: "SUPPORT TEST",
    bias: "NEUTRAL",
    price: "6,480",
    target: "6,620",
    stopLoss: "6,390",
    rationale: "Testing major demand shelf at 6,450. Awaiting decisive reversal candlestick confirmation.",
    confidence: 76,
  },
  {
    id: "sig-5",
    time: "13:58:10",
    symbol: "BANK NIFTY",
    type: "HARMONIC",
    bias: "BULLISH",
    price: "54,230.15",
    target: "54,800",
    stopLoss: "53,850",
    rationale: "Bullish Bat pattern PRZ completion followed by strong impulsive 5-minute green bars.",
    confidence: 90,
  },
];
