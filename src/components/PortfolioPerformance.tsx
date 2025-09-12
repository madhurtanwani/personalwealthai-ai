import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PerformanceAlerts } from '@/components/PerformanceAlerts'
import { PortfolioRebalancing } from '@/components/PortfolioRebalancing'
import { 
  TrendUp, 
  TrendDown, 
  DollarSign, 
  Calendar,
  PieChart,
  BarChart,
  Activity,
  Target,
  ArrowUp,
  ArrowDown
} from '@phosphor-icons/react'

interface PortfolioHolding {
  symbol: string
  name: string
  shares: number
  currentPrice: number
  purchasePrice: number
  allocation: number
  sector: string
}

interface PerformanceData {
  totalValue: number
  totalGainLoss: number
  gainLossPercent: number
  dayChange: number
  dayChangePercent: number
  holdings: PortfolioHolding[]
  lastUpdated: string
}

interface PerformanceMetrics {
  '1D': number
  '1W': number
  '1M': number
  '3M': number
  '1Y': number
  'YTD': number
}

export function PortfolioPerformance() {
  const [portfolio] = useKV<any>('user-portfolio', null)
  const [performanceData, setPerformanceData] = useKV<PerformanceData | null>('portfolio-performance', null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState<keyof PerformanceMetrics>('1D')
  const [activeTab, setActiveTab] = useState('overview')

  // Mock performance metrics for different time periods
  const performanceMetrics: PerformanceMetrics = {
    '1D': 0.85,
    '1W': 2.34,
    '1M': -1.23,
    '3M': 8.45,
    '1Y': 12.67,
    'YTD': 15.23
  }

  // Simulate fetching real-time portfolio data
  const fetchPortfolioData = async () => {
    if (!portfolio) return

    setIsLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate mock performance data based on portfolio recommendations
    const mockHoldings: PortfolioHolding[] = [
      {
        symbol: 'VTI',
        name: 'Vanguard Total Stock Market ETF',
        shares: 45,
        currentPrice: 245.67,
        purchasePrice: 235.20,
        allocation: 40,
        sector: 'Broad Market'
      },
      {
        symbol: 'VTIAX',
        name: 'Vanguard Total International Stock',
        shares: 25,
        currentPrice: 118.45,
        purchasePrice: 115.80,
        allocation: 30,
        sector: 'International'
      },
      {
        symbol: 'BND',
        name: 'Vanguard Total Bond Market ETF',
        shares: 35,
        currentPrice: 78.90,
        purchasePrice: 79.45,
        allocation: 20,
        sector: 'Bonds'
      },
      {
        symbol: 'VNQ',
        name: 'Vanguard Real Estate ETF',
        shares: 15,
        currentPrice: 92.34,
        purchasePrice: 88.67,
        allocation: 10,
        sector: 'Real Estate'
      }
    ]

    const totalValue = mockHoldings.reduce((sum, holding) => 
      sum + (holding.shares * holding.currentPrice), 0
    )
    
    const totalCost = mockHoldings.reduce((sum, holding) => 
      sum + (holding.shares * holding.purchasePrice), 0
    )

    const totalGainLoss = totalValue - totalCost
    const gainLossPercent = (totalGainLoss / totalCost) * 100

    const newPerformanceData: PerformanceData = {
      totalValue,
      totalGainLoss,
      gainLossPercent,
      dayChange: totalValue * 0.0085, // Mock 0.85% daily change
      dayChangePercent: 0.85,
      holdings: mockHoldings,
      lastUpdated: new Date().toISOString()
    }

    setPerformanceData(newPerformanceData)
    setIsLoading(false)
  }

  useEffect(() => {
    if (portfolio && !performanceData) {
      fetchPortfolioData()
    }
  }, [portfolio])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount)
  }

  const formatPercent = (percent: number) => {
    const sign = percent >= 0 ? '+' : ''
    return `${sign}${percent.toFixed(2)}%`
  }

  if (!portfolio) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Performance</CardTitle>
          <CardDescription>Complete your portfolio setup to view performance tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <PieChart size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No portfolio data available</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (isLoading || !performanceData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="animate-pulse" size={20} />
            Loading Portfolio Performance...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-muted rounded w-1/2"></div>
            </div>
            <Progress value={65} className="animate-pulse" />
          </div>
        </CardContent>
      </Card>
    )
  }

  const isPositive = performanceData.gainLossPercent >= 0

  return (
    <div className="space-y-6">
      {/* Performance Alerts */}
      <PerformanceAlerts />
      
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">{formatCurrency(performanceData.totalValue)}</p>
              </div>
              <DollarSign size={24} className="text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Gain/Loss</p>
                <p className={`text-2xl font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(performanceData.totalGainLoss)}
                </p>
                <p className={`text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {formatPercent(performanceData.gainLossPercent)}
                </p>
              </div>
              {isPositive ? (
                <TrendUp size={24} className="text-green-600" />
              ) : (
                <TrendDown size={24} className="text-red-600" />
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Change</p>
                <p className={`text-2xl font-bold ${performanceData.dayChangePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(performanceData.dayChange)}
                </p>
                <p className={`text-sm ${performanceData.dayChangePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatPercent(performanceData.dayChangePercent)}
                </p>
              </div>
              <Activity size={24} className="text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="text-lg font-semibold">
                  {new Date(performanceData.lastUpdated).toLocaleTimeString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(performanceData.lastUpdated).toLocaleDateString()}
                </p>
              </div>
              <Calendar size={24} className="text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Charts and Details */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="rebalance">Rebalance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Allocation</CardTitle>
              <CardDescription>Current distribution of your investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {performanceData.holdings.map((holding) => {
                  const value = holding.shares * holding.currentPrice
                  const gainLoss = value - (holding.shares * holding.purchasePrice)
                  const gainLossPercent = (gainLoss / (holding.shares * holding.purchasePrice)) * 100
                  const isPositiveHolding = gainLoss >= 0

                  return (
                    <div key={holding.symbol} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="font-mono">
                            {holding.symbol}
                          </Badge>
                          <div>
                            <p className="font-medium">{holding.name}</p>
                            <p className="text-sm text-muted-foreground">{holding.sector}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(value)}</p>
                          <p className={`text-sm ${isPositiveHolding ? 'text-green-600' : 'text-red-600'}`}>
                            {formatPercent(gainLossPercent)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={holding.allocation} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12">
                          {holding.allocation}%
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="holdings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Individual Holdings</CardTitle>
              <CardDescription>Detailed view of each investment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Symbol</th>
                      <th className="text-left py-2">Shares</th>
                      <th className="text-right py-2">Current Price</th>
                      <th className="text-right py-2">Market Value</th>
                      <th className="text-right py-2">Gain/Loss</th>
                      <th className="text-right py-2">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {performanceData.holdings.map((holding) => {
                      const marketValue = holding.shares * holding.currentPrice
                      const costBasis = holding.shares * holding.purchasePrice
                      const gainLoss = marketValue - costBasis
                      const gainLossPercent = (gainLoss / costBasis) * 100
                      const isPositive = gainLoss >= 0

                      return (
                        <tr key={holding.symbol} className="border-b">
                          <td className="py-3">
                            <div>
                              <p className="font-medium">{holding.symbol}</p>
                              <p className="text-xs text-muted-foreground">{holding.sector}</p>
                            </div>
                          </td>
                          <td className="py-3">{holding.shares}</td>
                          <td className="py-3 text-right">{formatCurrency(holding.currentPrice)}</td>
                          <td className="py-3 text-right font-medium">{formatCurrency(marketValue)}</td>
                          <td className={`py-3 text-right ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                            {formatCurrency(gainLoss)}
                          </td>
                          <td className={`py-3 text-right ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                            <div className="flex items-center justify-end gap-1">
                              {isPositive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                              {formatPercent(gainLossPercent)}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Returns across different time periods</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {Object.entries(performanceMetrics).map(([period, return_]) => (
                  <Card key={period} className={`cursor-pointer transition-colors ${
                    selectedPeriod === period ? 'ring-2 ring-primary' : ''
                  }`} onClick={() => setSelectedPeriod(period as keyof PerformanceMetrics)}>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">{period}</p>
                      <p className={`text-lg font-bold ${return_ >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatPercent(return_)}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">Performance Analysis</h4>
                <p className="text-sm text-muted-foreground">
                  Your portfolio has shown strong performance over the selected {selectedPeriod} period 
                  with a return of {formatPercent(performanceMetrics[selectedPeriod])}. 
                  {performanceMetrics[selectedPeriod] >= 0 
                    ? ' This positive return indicates your investment strategy is performing well.' 
                    : ' While this period shows a negative return, consider your long-term investment goals.'
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rebalance" className="space-y-4">
          <PortfolioRebalancing />
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={fetchPortfolioData} disabled={isLoading}>
          <Activity size={16} className="mr-2" />
          Refresh Data
        </Button>
        <Button variant="outline">
          <BarChart size={16} className="mr-2" />
          View Full Report
        </Button>
        <Button 
          variant="outline"
          onClick={() => setActiveTab('rebalance')}
        >
          <Target size={16} className="mr-2" />
          Rebalance Portfolio
        </Button>
      </div>
    </div>
  )
}