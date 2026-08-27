export interface ResearchArticle {
  id: string;
  category: "Market Outlook" | "Technical Analysis" | "Equity Research" | "Commodity Outlook" | "Weekly Market Review";
  title: string;
  readTime: string;
  date: string;
  shortDescription: string;
  author: string;
  authorRole: string;
  tags: string[];
  keyLevels: {
    bias: "BULLISH" | "BEARISH" | "NEUTRAL";
    primarySupport: string;
    secondarySupport: string;
    primaryResistance: string;
    secondaryResistance: string;
    keyPivot: string;
  };
  executiveSummary: string;
  technicalObservations: string[];
  macroFactors: string[];
  riskConsiderations: string[];
  chartImagePlaceholder: string;
}

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    id: "nifty-all-time-high-expansion",
    category: "Market Outlook",
    title: "Nifty 50 Structural Expansion: Decoding The Path Beyond 25,200",
    readTime: "5 min read",
    date: "Aug 27, 2026",
    shortDescription:
      "A deep multi-timeframe evaluation of Indian equity indices, institutional sector rotation, and options gamma pinning zones.",
    author: "Institutional Research Desk",
    authorRole: "Senior Quantitative & Technical Strategist",
    tags: ["Nifty50", "IndexDerivatives", "FIIFlows", "MarketStructure"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "24,950",
      secondarySupport: "24,800",
      primaryResistance: "25,380",
      secondaryResistance: "25,600",
      keyPivot: "25,120",
    },
    executiveSummary:
      "The benchmark Nifty 50 index continues to maintain an ascending price channel on both daily and weekly timeframe charts. Despite intermittent volatility in global bond yields, sustained domestic institutional liquidity and aggressive call un-winding at 25,000 strikes have formed a resilient base.",
    technicalObservations: [
      "Index is comfortably trading above its 20-day and 50-day Exponential Moving Averages (EMA 20 at 24,890).",
      "Relative Strength Index (RSI 14) stands at 64.20, indicating healthy upward momentum without overbought extremes.",
      "Cumulative Open Interest (OI) build-up indicates strong put writing at 25,000 and 24,900 strikes, serving as critical demand cushion.",
      "Weekly volume profile displays value area migration higher, confirming authentic buyer commitment rather than short covering alone.",
    ],
    macroFactors: [
      "Stable domestic inflation prints and resilient GST collections underpinning macroeconomic fundamentals.",
      "Moderation in crude oil prices reducing sovereign import bill pressures.",
      "Foreign Institutional Investors (FII) net positioning shifting from extreme short to neutral-long territory.",
    ],
    riskConsiderations: [
      "A decisive daily close below 24,800 would invalidate immediate bullish continuation and open a corrective test towards 24,500.",
      "Upcoming US Federal Reserve FOMC minutes and currency volatility require strict stop-loss adherence.",
    ],
    chartImagePlaceholder: "nifty_structure_chart",
  },
  {
    id: "bullion-supercycle-gold-silver",
    category: "Commodity Outlook",
    title: "Gold & Silver Macro Trajectory: Geopolitical Hedging & Central Bank Accumulation",
    readTime: "6 min read",
    date: "Aug 26, 2026",
    shortDescription:
      "Comprehensive commodity research examining MCX Gold ₹75,000+ sustainability, Silver industrial demand, and central bank reserve allocations.",
    author: "Commodity Research Desk",
    authorRole: "Chief Bullion Analyst",
    tags: ["MCXGold", "MCXSilver", "CentralBanks", "Commodities"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "₹74,800",
      secondarySupport: "₹74,200",
      primaryResistance: "₹76,100",
      secondaryResistance: "₹76,800",
      keyPivot: "₹75,200",
    },
    executiveSummary:
      "Precious metals continue to witness robust institutional support. Central bank gold reserves continue to scale new highs, creating an inelastic demand baseline that counters short-term interest rate headwinds. Silver remains bolstered by solar photovoltaic and electronics manufacturing consumption.",
    technicalObservations: [
      "MCX Gold has formed an inverted Head & Shoulders continuation pattern on the daily chart with neckline breakout confirmed above ₹74,900.",
      "Silver 1kg (MCX) is consolidating in a high-tight flag above ₹90,000; a sustained break above ₹92,000 targets ₹95,500.",
      "Gold/Silver ratio has declined from 86 to 82.5, historically signalling commodity bull market expansion.",
    ],
    macroFactors: [
      "De-dollarization thematic and sovereign reserve diversification by emerging market central banks.",
      "Global real yield consolidation providing a conducive backdrop for non-yielding monetary assets.",
    ],
    riskConsiderations: [
      "Sharp unexpected appreciation in the US Dollar Index (DXY > 103.50) may trigger localized consolidation in COMEX futures.",
    ],
    chartImagePlaceholder: "gold_commodity_chart",
  },
  {
    id: "banking-sector-credit-growth",
    category: "Equity Research",
    title: "Bank Nifty Leadership: Balance Sheet Quality & Credit Cycle Dynamics",
    readTime: "4 min read",
    date: "Aug 25, 2026",
    shortDescription:
      "Sectoral research covering private and PSU banking majors, Net Interest Margin (NIM) stabilization, and derivative positioning.",
    author: "Sectoral Strategy Group",
    authorRole: "Lead Banking Sector Analyst",
    tags: ["BankNifty", "HDFCBANK", "ICICIBANK", "CreditGrowth"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "53,600",
      secondarySupport: "53,200",
      primaryResistance: "54,650",
      secondaryResistance: "55,200",
      keyPivot: "54,000",
    },
    executiveSummary:
      "The banking index is completing a prolonged consolidation base. As credit growth stabilizes in the 12-14% range and asset quality metrics remain at multi-decade bests, large private lenders are displaying renewed institutional accumulation.",
    technicalObservations: [
      "Bank Nifty has broken out from a 6-week descending channel on above-average delivery volume.",
      "Major constituents like ICICI Bank and Kotak Bank are displaying bullish momentum divergence on weekly stochastics.",
    ],
    macroFactors: [
      "Systemic liquidity remaining in neutral to mildly surplus state.",
      "Deposit growth gradually catching up with credit disbursements, easing margin compression fears.",
    ],
    riskConsiderations: [
      "Unanticipated regulatory tightening on unsecured retail lending could induce temporary intraday swings.",
    ],
    chartImagePlaceholder: "bank_nifty_chart",
  },
  {
    id: "crude-oil-wti-supply-discipline",
    category: "Commodity Outlook",
    title: "Crude Oil Equilibrium: OPEC+ Voluntary Cuts vs Global Demand Signals",
    readTime: "5 min read",
    date: "Aug 24, 2026",
    shortDescription:
      "Technical and fundamental energy market review analyzing WTI / MCX Crude trading bands and shipping freight implications.",
    author: "Energy Research Desk",
    authorRole: "Global Energy Strategist",
    tags: ["CrudeOil", "MCX", "OPEC", "Energy"],
    keyLevels: {
      bias: "NEUTRAL",
      primarySupport: "₹6,350",
      secondarySupport: "₹6,220",
      primaryResistance: "₹6,620",
      secondaryResistance: "₹6,780",
      keyPivot: "₹6,480",
    },
    executiveSummary:
      "Crude oil prices remain range-bound within a well-defined technical bracket. While supply curtailments from OPEC+ provide a firm floor near $72-74/bbl (WTI), non-OPEC production growth and cautious manufacturing activity keep upside capped.",
    technicalObservations: [
      "MCX Crude is oscillating between its 100-day and 200-day SMAs with declining average true range (ATR).",
      "Mean-reversion trading strategies between ₹6,380 and ₹6,600 exhibit high statistical probability.",
    ],
    macroFactors: [
      "Strategic petroleum reserve refills and geopolitical transit security in key maritime chokepoints.",
    ],
    riskConsiderations: [
      "Break below ₹6,220 invalidates consolidation thesis and initiates a test of yearly support.",
    ],
    chartImagePlaceholder: "crude_oil_chart",
  },
  {
    id: "weekly-market-review-derivatives",
    category: "Weekly Market Review",
    title: "Weekly Derivatives & Technical Wrap: Sector Rotation & Institutional Flow Analysis",
    readTime: "7 min read",
    date: "Aug 23, 2026",
    shortDescription:
      "A comprehensive review of weekly index options Max Pain levels, rollover percentages, and high-conviction sectoral shifts.",
    author: "Quantitative Strategy Desk",
    authorRole: "Head of Derivatives Research",
    tags: ["WeeklyReview", "MaxPain", "OptionsFlow", "SectorRotation"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "25,000",
      secondarySupport: "24,850",
      primaryResistance: "25,400",
      secondaryResistance: "25,650",
      keyPivot: "25,150",
    },
    executiveSummary:
      "Automotive, Capital Goods, and Metals led the weekly performance tables, while Defensive sectors (IT, Pharma) witnessed tactical profit taking. Cumulative index rollovers stood at 79.4%, exceeding the 3-month average of 76.2%.",
    technicalObservations: [
      "India VIX settled at 12.84, confirming low implied volatility and favorable conditions for trend-following strategies.",
      "Advance/Decline ratio across the NSE 500 closed the week at a strong 1.84:1.",
    ],
    macroFactors: [
      "Global risk appetite remaining buoyant with S&P 500 and Nikkei 225 trading near structural resistance zones.",
    ],
    riskConsiderations: [
      "Low VIX environments warrant vigilant position sizing to mitigate sudden tail-risk volatility expansion.",
    ],
    chartImagePlaceholder: "weekly_derivatives_chart",
  },
  {
    id: "technical-harmonic-patterns-guide",
    category: "Technical Analysis",
    title: "Harmonic Geometry In Modern Markets: Identifying High-Probability Reversal Zones",
    readTime: "6 min read",
    date: "Aug 22, 2026",
    shortDescription:
      "A quantitative methodology paper on Gartley, Bat, and Butterfly pattern identification applied to Indian equity scrips.",
    author: "Technical Research Desk",
    authorRole: "Harmonic & Price Action Specialist",
    tags: ["TechnicalAnalysis", "HarmonicPatterns", "Fibonacci", "PriceAction"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "Multi-Timeframe",
      secondarySupport: "Fib 61.8% PRZ",
      primaryResistance: "Target 1 (38.2%)",
      secondaryResistance: "Target 2 (61.8%)",
      keyPivot: "Pattern Vertex D",
    },
    executiveSummary:
      "Harmonic patterns combine Fibonacci ratios with geometric wave structures to isolate precise Potential Reversal Zones (PRZ). When corroborated with volume divergence and candlestick exhaustion, they offer unmatched risk-to-reward ratios.",
    technicalObservations: [
      "Case study evaluation of recent Bullish Bat setups on Bank Nifty constituents yielding > 1:3.5 risk-reward outcomes.",
      "Strict confluence rules: Pattern validity requires minimum 3-point Fibonacci confluence within a 0.5% price band.",
    ],
    macroFactors: [
      "Algorithmic execution clustering around standard Fibonacci nodes amplifies harmonic zone precision.",
    ],
    riskConsiderations: [
      "Invalidation occurs immediately if price decisively violates Point X; predefined stop losses are non-negotiable.",
    ],
    chartImagePlaceholder: "harmonic_geometry_chart",
  },
];
