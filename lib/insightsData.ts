export interface ResearchArticle {
  id: string;
  category:
    | "Indian Stock Market"
    | "NIFTY 50"
    | "Bank NIFTY"
    | "Sector Analysis"
    | "Equity Research"
    | "Commodity Market"
    | "Gold & Silver"
    | "Crude Oil"
    | "Technical Analysis"
    | "Weekly Market Outlook";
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
    id: "indian-stock-market-weekly-outlook",
    category: "Weekly Market Outlook",
    title: "Indian Stock Market Weekly Outlook",
    readTime: "5 min read",
    date: "Aug 29, 2026",
    shortDescription:
      "A structured overview of Indian equity trends, major index levels, sector rotation, and global cues for the upcoming trading week.",
    author: "Equity & Commodity Research Desk",
    authorRole: "Market Research Desk",
    tags: ["IndianStockMarket", "Nifty50", "BankNifty", "WeeklyOutlook"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "24,950",
      secondarySupport: "24,800",
      primaryResistance: "25,380",
      secondaryResistance: "25,600",
      keyPivot: "25,120",
    },
    executiveSummary:
      "Indian benchmark indices continue to display resilient underlying price action. Key sectoral indices including Auto, Banking and Metals maintain structured upward channels, supported by steady domestic participation.",
    technicalObservations: [
      "Benchmark Nifty 50 maintains higher-low price formations across daily and weekly timeframe charts.",
      "Index holds comfortably above major Exponential Moving Averages (EMA 20 & EMA 50).",
      "Derivative open interest clustering shows consistent put build-up at key psychological round strikes.",
      "Market breadth across NSE broad-market indices demonstrates stable advance-decline participation.",
    ],
    macroFactors: [
      "Domestic macroeconomic indicators and GST revenue collections indicate continuous domestic economic stability.",
      "Global crude oil prices stabilizing within a predictable bracket, supporting domestic inflation outlook.",
    ],
    riskConsiderations: [
      "A sustained break below primary support at 24,800 would signal a shift towards a short-term consolidation phase.",
      "Global interest rate trajectories and currency fluctuations remain key external variables.",
    ],
    chartImagePlaceholder: "nifty_weekly_chart",
  },
  {
    id: "nifty-50-key-levels-to-watch",
    category: "NIFTY 50",
    title: "NIFTY 50: Key Levels To Watch",
    readTime: "4 min read",
    date: "Aug 28, 2026",
    shortDescription:
      "Detailed technical analysis outlining important support, resistance, pivot zones and price momentum for the benchmark NIFTY 50.",
    author: "Technical Research Desk",
    authorRole: "Technical Analyst",
    tags: ["Nifty50", "TechnicalAnalysis", "SupportResistance", "PriceAction"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "25,000",
      secondarySupport: "24,850",
      primaryResistance: "25,350",
      secondaryResistance: "25,500",
      keyPivot: "25,150",
    },
    executiveSummary:
      "NIFTY 50 is holding above its critical short-term pivot level of 25,150. A structured breakout above 25,350 opens up potential expansion toward 25,500, while 25,000 acts as immediate baseline support.",
    technicalObservations: [
      "Momentum oscillators (RSI 14) indicate balanced momentum in the 60-65 zone without overbought extremes.",
      "Daily candlestick structures reflect consistent buying on intraday dips towards moving average supports.",
      "Important Fibonacci confluence zones align with 25,000 as high-probability structural support.",
    ],
    macroFactors: [
      "Consistent institutional allocation across large-cap index heavyweights.",
    ],
    riskConsiderations: [
      "Decisive close below 24,850 invalidates the immediate bullish continuation structure.",
    ],
    chartImagePlaceholder: "nifty_levels_chart",
  },
  {
    id: "bank-nifty-market-structure",
    category: "Bank NIFTY",
    title: "Bank NIFTY: Understanding Current Market Structure",
    readTime: "5 min read",
    date: "Aug 27, 2026",
    shortDescription:
      "Analysis of Bank NIFTY price trends, major banking constituents, support and resistance boundaries, and momentum indicators.",
    author: "Sector Research Group",
    authorRole: "Banking Sector Analyst",
    tags: ["BankNifty", "BankingSector", "IndexAnalysis", "PriceLevels"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "53,800",
      secondarySupport: "53,200",
      primaryResistance: "54,600",
      secondaryResistance: "55,100",
      keyPivot: "54,100",
    },
    executiveSummary:
      "Bank NIFTY has transitioned from a consolidation range into a constructive price expansion. Private and public sector lenders are displaying aligned momentum, contributing to overall index stability.",
    technicalObservations: [
      "Index has resolved an ascending triangle pattern with volume confirmation above 54,000.",
      "Leading private banks are establishing higher support bases near their respective 20-day averages.",
    ],
    macroFactors: [
      "Credit growth stability and healthy balance sheet quality supporting systemic banking outlook.",
    ],
    riskConsiderations: [
      "Slippage below 53,200 would suggest renewed sideways range-bound trading.",
    ],
    chartImagePlaceholder: "bank_nifty_structure_chart",
  },
  {
    id: "gold-market-outlook-technical-levels",
    category: "Gold & Silver",
    title: "Gold Market Outlook: Key Technical Levels",
    readTime: "5 min read",
    date: "Aug 26, 2026",
    shortDescription:
      "Technical analysis and commodity observations on domestic Gold prices, key support/resistance zones, and market-moving factors.",
    author: "Commodity Research Desk",
    authorRole: "Commodity Strategist",
    tags: ["Gold", "Silver", "Commodities", "MCX", "TechnicalLevels"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "₹74,500",
      secondarySupport: "₹73,800",
      primaryResistance: "₹75,900",
      secondaryResistance: "₹76,500",
      keyPivot: "₹75,000",
    },
    executiveSummary:
      "Domestic Gold prices remain well-supported above ₹74,500. Central bank reserve demand and global macroeconomic conditions continue to provide an underlying baseline for precious metal commodities.",
    technicalObservations: [
      "Daily chart maintains an orderly upward channel with higher-troughs formation.",
      "Support near ₹74,500 coincides with the 50-day moving average and prior breakout zone.",
    ],
    macroFactors: [
      "Global currency trends and physical bullion demand trends shaping intermediate price movements.",
    ],
    riskConsiderations: [
      "A drop below ₹73,800 would indicate extended technical consolidation.",
    ],
    chartImagePlaceholder: "gold_levels_chart",
  },
  {
    id: "indian-equity-market-sector-performance",
    category: "Sector Analysis",
    title: "Indian Equity Market: Sector-Wise Performance",
    readTime: "6 min read",
    date: "Aug 25, 2026",
    shortDescription:
      "Comparative analysis of sectoral performance across Auto, IT, Pharma, FMCG, Realty, and Metal indices in the Indian market.",
    author: "Equity Research Desk",
    authorRole: "Senior Equity Analyst",
    tags: ["SectorAnalysis", "IndianEquities", "NiftyIT", "NiftyAuto", "NiftyMetal"],
    keyLevels: {
      bias: "BULLISH",
      primarySupport: "Sectoral Range",
      secondarySupport: "Prior Swing Lows",
      primaryResistance: "Yearly Highs",
      secondaryResistance: "Expansion Targets",
      keyPivot: "Sector Index Pivots",
    },
    executiveSummary:
      "Sectoral rotation remains active across the Indian market. While capital goods, auto and industrial sectors lead performance tables, defensive segments such as IT and FMCG offer structural stability.",
    technicalObservations: [
      "NIFTY Auto and NIFTY Metal continue to display relative strength versus the broader market.",
      "NIFTY IT is consolidating in a tight base near major long-term moving average clusters.",
    ],
    macroFactors: [
      "Domestic capital expenditure momentum and corporate earnings trends driving sector differentiation.",
    ],
    riskConsiderations: [
      "Global demand deceleration could temporarily impact export-oriented sectoral baskets.",
    ],
    chartImagePlaceholder: "sector_performance_chart",
  },
  {
    id: "crude-oil-price-movement-factors",
    category: "Crude Oil",
    title: "Crude Oil: Factors Influencing Price Movement",
    readTime: "4 min read",
    date: "Aug 24, 2026",
    shortDescription:
      "Research observations examining global energy demand, supply dynamics, and key technical price levels for Crude Oil.",
    author: "Energy Research Desk",
    authorRole: "Energy Market Analyst",
    tags: ["CrudeOil", "Energy", "MCX", "CommodityResearch"],
    keyLevels: {
      bias: "NEUTRAL",
      primarySupport: "₹6,300",
      secondarySupport: "₹6,150",
      primaryResistance: "₹6,650",
      secondaryResistance: "₹6,800",
      keyPivot: "₹6,450",
    },
    executiveSummary:
      "Crude oil prices are moving within a defined horizontal range. Key market drivers include global inventory data, OPEC+ supply management policies, and global economic growth projections.",
    technicalObservations: [
      "Price action continues to oscillate between ₹6,300 support and ₹6,650 resistance boundaries.",
      "Momentum indicators reflect range-bound behavior with no immediate directional breakout confirmed.",
    ],
    macroFactors: [
      "Geopolitical shipping routes and global inventory reports impacting short-term supply considerations.",
    ],
    riskConsiderations: [
      "A breakdown below ₹6,150 would open further downside towards annual support zones.",
    ],
    chartImagePlaceholder: "crude_factors_chart",
  },
];

