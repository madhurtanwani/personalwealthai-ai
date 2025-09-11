// Data service for fetching stock, mutual fund, and ETF data
// In production, this would integrate with real APIs like NSE, BSE, AMFI, etc.

export interface SecurityData {
  symbol: string
  name: string
  type: 'stock' | 'mutual_fund' | 'etf' | 'bond' | 'reit'
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap?: number
  expense_ratio?: number
  aum?: number
  rating?: number
  category?: string
  isin?: string
  exchange: string
  sector?: string
  lastUpdated: string
}

export interface MutualFundData extends SecurityData {
  type: 'mutual_fund'
  nav: number
  aum: number
  expense_ratio: number
  rating: number
  category: string
  fund_manager: string
  min_investment: number
  exit_load?: number
  returns_1y?: number
  returns_3y?: number
  returns_5y?: number
}

export interface StockData extends SecurityData {
  type: 'stock'
  pe_ratio?: number
  pb_ratio?: number
  dividend_yield?: number
  market_cap: number
  sector: string
  beta?: number
  eps?: number
}

export interface ETFData extends SecurityData {
  type: 'etf'
  tracking_index: string
  expense_ratio: number
  aum: number
  premium_discount?: number
  tracking_error?: number
}

// Mock data for demonstration - in production, integrate with real APIs
const MOCK_STOCKS: StockData[] = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd',
    type: 'stock',
    price: 2456.75,
    change: 23.45,
    changePercent: 0.96,
    volume: 1234567,
    market_cap: 1659000000000,
    pe_ratio: 15.2,
    pb_ratio: 2.1,
    dividend_yield: 0.8,
    sector: 'Energy',
    beta: 0.85,
    eps: 161.5,
    exchange: 'NSE',
    isin: 'INE002A01018',
    lastUpdated: new Date().toISOString()
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services Ltd',
    type: 'stock',
    price: 3567.80,
    change: -12.30,
    changePercent: -0.34,
    volume: 987654,
    market_cap: 1299000000000,
    pe_ratio: 28.5,
    pb_ratio: 11.2,
    dividend_yield: 1.2,
    sector: 'Information Technology',
    beta: 0.75,
    eps: 125.2,
    exchange: 'NSE',
    isin: 'INE467B01029',
    lastUpdated: new Date().toISOString()
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd',
    type: 'stock',
    price: 1678.90,
    change: 8.75,
    changePercent: 0.52,
    volume: 2345678,
    market_cap: 924000000000,
    pe_ratio: 19.8,
    pb_ratio: 3.2,
    dividend_yield: 1.0,
    sector: 'Banking',
    beta: 0.92,
    eps: 84.7,
    exchange: 'NSE',
    isin: 'INE040A01034',
    lastUpdated: new Date().toISOString()
  }
]

const MOCK_MUTUAL_FUNDS: MutualFundData[] = [
  {
    symbol: 'AXISBLUECHIP',
    name: 'Axis Bluechip Fund',
    type: 'mutual_fund',
    price: 45.67,
    nav: 45.67,
    change: 0.23,
    changePercent: 0.51,
    volume: 0,
    aum: 15670000000,
    expense_ratio: 1.75,
    rating: 4,
    category: 'Large Cap',
    fund_manager: 'Shreyash Devalkar',
    min_investment: 5000,
    exit_load: 1.0,
    returns_1y: 12.5,
    returns_3y: 15.8,
    returns_5y: 14.2,
    exchange: 'AMFI',
    isin: 'INF846K01EQ2',
    lastUpdated: new Date().toISOString()
  },
  {
    symbol: 'ICICIPRU500',
    name: 'ICICI Prudential Nifty 500 Index Fund',
    type: 'mutual_fund',
    price: 98.45,
    nav: 98.45,
    change: 0.67,
    changePercent: 0.68,
    volume: 0,
    aum: 8950000000,
    expense_ratio: 0.20,
    rating: 5,
    category: 'Index Fund',
    fund_manager: 'Neeraj Kumar',
    min_investment: 5000,
    returns_1y: 18.2,
    returns_3y: 16.5,
    returns_5y: 15.1,
    exchange: 'AMFI',
    isin: 'INF109K01VX5',
    lastUpdated: new Date().toISOString()
  }
]

const MOCK_ETFS: ETFData[] = [
  {
    symbol: 'NIFTYBEES',
    name: 'Nippon India ETF Nifty BeES',
    type: 'etf',
    price: 195.45,
    change: 1.23,
    changePercent: 0.63,
    volume: 456789,
    aum: 12340000000,
    expense_ratio: 0.05,
    tracking_index: 'Nifty 50',
    premium_discount: 0.02,
    tracking_error: 0.08,
    exchange: 'NSE',
    isin: 'INF204K01424',
    lastUpdated: new Date().toISOString()
  },
  {
    symbol: 'BANKBEES',
    name: 'Nippon India ETF Bank BeES',
    type: 'etf',
    price: 425.67,
    change: -2.34,
    changePercent: -0.55,
    volume: 234567,
    aum: 5670000000,
    expense_ratio: 0.05,
    tracking_index: 'Nifty Bank',
    premium_discount: -0.01,
    tracking_error: 0.12,
    exchange: 'NSE',
    isin: 'INF204K01432',
    lastUpdated: new Date().toISOString()
  }
]

export class DataService {
  private static instance: DataService
  private cache: Map<string, { data: SecurityData[], timestamp: number }> = new Map()
  private readonly CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

  static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService()
    }
    return DataService.instance
  }

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < this.CACHE_DURATION
  }

  async getStocks(symbols?: string[]): Promise<StockData[]> {
    const cacheKey = `stocks_${symbols?.join(',') || 'all'}`
    const cached = this.cache.get(cacheKey)
    
    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data as StockData[]
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    let data = MOCK_STOCKS
    if (symbols) {
      data = MOCK_STOCKS.filter(stock => symbols.includes(stock.symbol))
    }

    this.cache.set(cacheKey, { data, timestamp: Date.now() })
    return data
  }

  async getMutualFunds(category?: string): Promise<MutualFundData[]> {
    const cacheKey = `mf_${category || 'all'}`
    const cached = this.cache.get(cacheKey)
    
    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data as MutualFundData[]
    }

    await new Promise(resolve => setTimeout(resolve, 500))
    
    let data = MOCK_MUTUAL_FUNDS
    if (category) {
      data = MOCK_MUTUAL_FUNDS.filter(fund => fund.category.toLowerCase().includes(category.toLowerCase()))
    }

    this.cache.set(cacheKey, { data, timestamp: Date.now() })
    return data
  }

  async getETFs(trackingIndex?: string): Promise<ETFData[]> {
    const cacheKey = `etf_${trackingIndex || 'all'}`
    const cached = this.cache.get(cacheKey)
    
    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data as ETFData[]
    }

    await new Promise(resolve => setTimeout(resolve, 500))
    
    let data = MOCK_ETFS
    if (trackingIndex) {
      data = MOCK_ETFS.filter(etf => etf.tracking_index.toLowerCase().includes(trackingIndex.toLowerCase()))
    }

    this.cache.set(cacheKey, { data, timestamp: Date.now() })
    return data
  }

  async searchSecurities(query: string, type?: 'stock' | 'mutual_fund' | 'etf'): Promise<SecurityData[]> {
    const [stocks, mutualFunds, etfs] = await Promise.all([
      this.getStocks(),
      this.getMutualFunds(),
      this.getETFs()
    ])

    let allSecurities: SecurityData[] = [...stocks, ...mutualFunds, ...etfs]
    
    if (type) {
      allSecurities = allSecurities.filter(security => security.type === type)
    }

    return allSecurities.filter(security => 
      security.name.toLowerCase().includes(query.toLowerCase()) ||
      security.symbol.toLowerCase().includes(query.toLowerCase())
    )
  }

  async getMarketData(): Promise<{
    indices: { name: string; value: number; change: number; changePercent: number }[]
    topGainers: SecurityData[]
    topLosers: SecurityData[]
  }> {
    const cacheKey = 'market_data'
    const cached = this.cache.get(cacheKey)
    
    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data as any
    }

    await new Promise(resolve => setTimeout(resolve, 300))

    const indices = [
      { name: 'Nifty 50', value: 19674.25, change: 123.45, changePercent: 0.63 },
      { name: 'Sensex', value: 65953.48, change: 387.22, changePercent: 0.59 },
      { name: 'Bank Nifty', value: 43785.60, change: -234.67, changePercent: -0.53 },
      { name: 'Nifty IT', value: 30245.80, change: 156.34, changePercent: 0.52 }
    ]

    const allSecurities = [...MOCK_STOCKS, ...MOCK_MUTUAL_FUNDS, ...MOCK_ETFS]
    const topGainers = allSecurities
      .filter(s => s.changePercent > 0)
      .sort((a, b) => b.changePercent - a.changePercent)
      .slice(0, 5)
    
    const topLosers = allSecurities
      .filter(s => s.changePercent < 0)
      .sort((a, b) => a.changePercent - b.changePercent)
      .slice(0, 5)

    const data = { indices, topGainers, topLosers }
    this.cache.set(cacheKey, { data, timestamp: Date.now() })
    return data
  }

  // Real-time price updates (would connect to WebSocket in production)
  subscribeToRealTimeUpdates(symbols: string[], callback: (updates: SecurityData[]) => void): () => void {
    const interval = setInterval(async () => {
      // Simulate real-time price changes
      const updates = await Promise.all(
        symbols.map(async (symbol) => {
          const [stocks, mfs, etfs] = await Promise.all([
            this.getStocks([symbol]),
            this.getMutualFunds(),
            this.getETFs()
          ])
          
          const security = [...stocks, ...mfs, ...etfs].find(s => s.symbol === symbol)
          if (security) {
            // Simulate small price movements
            const priceChange = (Math.random() - 0.5) * security.price * 0.002
            return {
              ...security,
              price: security.price + priceChange,
              change: security.change + priceChange,
              changePercent: ((security.price + priceChange) / security.price - 1) * 100,
              lastUpdated: new Date().toISOString()
            }
          }
          return security
        })
      )
      
      callback(updates.filter(Boolean) as SecurityData[])
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }
}

export const dataService = DataService.getInstance()