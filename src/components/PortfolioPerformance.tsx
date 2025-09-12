import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
  lastUpdated: string
}

interface PerformanceMetrics {
  '1D': number
  '1W': number
  '1M': number
  '3M': number
  '1Y': number
}

interface PortfolioPerformanceProps {
  onOpenNotifications?: () => void
}

export function PortfolioPerformance({ onOpenNotifications }: PortfolioPerformanceProps) {
  const [portfolio] = useKV<any>('user-portfolio', null)
  const [performanceData, setPerformanceData] = useKV<PerformanceData | null>('portfolio-performance', null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState<keyof PerformanceMetrics>('1D')

  // Mock performance metrics for different time periods
  const performanceMetrics: PerformanceMetrics = {
    '1D': 0.85,
    '1W': 2.34,
    '1M': -1.23,
    '3M': 8.45,
    '1Y': 12.67,
  }

  // Simulate fetching real-time portfolio data
  const fetchPortfolioData = async () => {
    if (!portfolio) return

    setIsLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate mock performance data based on portfolio recommendations and actual investment amount
    const portfolioAmount = portfolio.totalAmount || 100000
    
    const mockHoldings: PortfolioHolding[] = [
      {
        symbol: 'VTI',
        name: 'Vanguard Total Stock Market ETF',
        shares: Math.floor((portfolioAmount * 0.40) / 238.45), // Calculate shares based on 40% allocation
        currentPrice: 238.45,
        purchasePrice: 235.20,
        allocation: 40,
        sector: 'Broad Market'
      },
      {
        symbol: 'VTIAX',
        name: 'Vanguard Total International Stock',
        shares: Math.floor((portfolioAmount * 0.30) / 118.45), // Calculate shares based on 30% allocation
        currentPrice: 118.45,
        purchasePrice: 115.80,
        allocation: 30,
        sector: 'International'
      },
      {
        symbol: 'BND',
        name: 'Vanguard Total Bond Market ETF',
        shares: Math.floor((portfolioAmount * 0.20) / 81.23), // Calculate shares based on 20% allocation
        currentPrice: 81.23,
        purchasePrice: 79.45,
        allocation: 20,
        sector: 'Bonds'
      },
      {
        symbol: 'VNQ',
        name: 'Vanguard Real Estate ETF',
        shares: Math.floor((portfolioAmount * 0.10) / 92.34), // Calculate shares based on 10% allocation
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
      lastUpdated: new Date().toISOString()
    }

    setPerformanceData(newPerformanceData)
    setIsLoading(false)
  }

  useEffect(() => {
    fetchPortfolioData()
  }, [portfolio])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
  }

  if (!portfolio) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">No portfolio data available</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Performance Alerts */}
      <PerformanceAlerts onOpenSettings={onOpenNotifications} />

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Portfolio Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">
                  {performanceData ? formatCurrency(performanceData.totalValue) : '--'}
                </p>
                {performanceData && (
                  <div className="flex items-center gap-1 mt-1">
                    <span className={`text-sm ${performanceData.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {performanceData.dayChange >= 0 ? <TrendUp size={14} /> : <TrendDown size={14} />}
                      {formatCurrency(Math.abs(performanceData.dayChange))} ({formatPercent(performanceData.dayChangePercent)})
                    </span>
                  </div>
                )}
              </div>
              <DollarSign size={24} className="text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Gain/Loss
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-2xl font-bold ${performanceData?.totalGainLoss && performanceData.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {performanceData ? formatCurrency(performanceData.totalGainLoss) : '--'}
                </p>
                {performanceData && (
                  <span className={`text-sm ${performanceData.gainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatPercent(performanceData.gainLossPercent)}
                  </span>
                )}
              </div>
              <Activity size={24} className="text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Last Updated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-medium">
                  {performanceData ? new Date(performanceData.lastUpdated).toLocaleTimeString() : '--'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {performanceData ? new Date(performanceData.lastUpdated).toLocaleDateString() : 'No data'}
                </p>
              </div>
              <Calendar size={24} className="text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedPeriod} onValueChange={(value) => setSelectedPeriod(value as keyof PerformanceMetrics)} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="1D">1D</TabsTrigger>
          <TabsTrigger value="1W">1W</TabsTrigger>
          <TabsTrigger value="1M">1M</TabsTrigger>
          <TabsTrigger value="3M">3M</TabsTrigger>
          <TabsTrigger value="1Y">1Y</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedPeriod} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart size={20} />
                Performance Analysis
              </CardTitle>
              <CardDescription>Returns for the selected time period</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-2">
                {performanceData && (
                  <>
                    <p className={`text-3xl font-bold ${performanceMetrics[selectedPeriod] >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatPercent(performanceMetrics[selectedPeriod])}
                    </p>
                    <Badge variant={performanceMetrics[selectedPeriod] >= 0 ? 'secondary' : 'destructive'}>
                      {selectedPeriod} Performance
                    </Badge>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart size={20} />
                  Portfolio Allocation
                </CardTitle>
                <CardDescription>Current distribution of your investments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData && (
                    <>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Stocks (VTI)</span>
                          <Badge variant="outline">40%</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">International (VTIAX)</span>
                          <Badge variant="outline">30%</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Bonds (BND)</span>
                          <Badge variant="outline">20%</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Real Estate (VNQ)</span>
                          <Badge variant="outline">10%</Badge>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Summary</CardTitle>
                <CardDescription>Key metrics for your portfolio</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Best Performer</span>
                    <div className="text-right">
                      <p className="text-sm font-medium">VTI</p>
                      <p className="text-xs text-green-600">+1.4%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Worst Performer</span>
                    <div className="text-right">
                      <p className="text-sm font-medium">BND</p>
                      <p className="text-xs text-red-600">-0.2%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Portfolio Volatility</span>
                    <Badge variant="secondary">Low</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Risk Level</span>
                    <Badge variant="outline">Moderate</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={fetchPortfolioData} disabled={isLoading}>
          {isLoading ? 'Refreshing...' : 'Refresh Data'}
        </Button>
        <Button variant="outline">
          View Full Report
        </Button>
        <PortfolioRebalancing />
      </div>
    </div>
  )
}