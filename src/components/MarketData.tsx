import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { TrendUp, TrendDown, Activity, RefreshCw } from '@phosphor-icons/react'
import { dataService, type SecurityData } from '@/services/dataService'

interface MarketDataProps {
  className?: string
}

export function MarketData({ className }: MarketDataProps) {
  const [marketData, setMarketData] = useState<{
    indices: { name: string; value: number; change: number; changePercent: number }[]
    topGainers: SecurityData[]
    topLosers: SecurityData[]
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchMarketData = async () => {
    try {
      setLoading(true)
      const data = await dataService.getMarketData()
      setMarketData(data)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Failed to fetch market data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMarketData()
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchMarketData, 30000)
    return () => clearInterval(interval)
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  const formatChange = (change: number, changePercent: number) => {
    const isPositive = change >= 0
    const Icon = isPositive ? TrendUp : TrendDown
    const colorClass = isPositive ? 'text-green-600' : 'text-red-600'
    
    return (
      <div className={`flex items-center gap-1 text-sm ${colorClass}`}>
        <Icon size={14} />
        <span>{Math.abs(change).toFixed(2)}</span>
        <span>({Math.abs(changePercent).toFixed(2)}%)</span>
      </div>
    )
  }

  if (loading && !marketData) {
    return (
      <Card className={className}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Market Overview</CardTitle>
            <Skeleton className="h-4 w-20" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={20} className="text-primary" />
            <CardTitle className="text-lg">Market Overview</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {lastUpdated && (
              <span className="text-xs text-muted-foreground">
                {lastUpdated.toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={fetchMarketData}
              disabled={loading}
              className="p-1 rounded-md hover:bg-muted transition-colors"
            >
              <RefreshCw size={14} className={`text-muted-foreground ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Market Indices */}
        <div>
          <h4 className="font-medium mb-3 text-sm text-muted-foreground">INDICES</h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {marketData?.indices.map((index) => (
              <div key={index.name} className="space-y-1">
                <div className="text-sm font-medium">{index.name}</div>
                <div className="text-lg font-semibold">
                  {index.value.toLocaleString('en-IN')}
                </div>
                {formatChange(index.change, index.changePercent)}
              </div>
            ))}
          </div>
        </div>

        {/* Top Gainers & Losers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Gainers */}
          <div>
            <h4 className="font-medium mb-3 text-sm text-muted-foreground flex items-center gap-2">
              <TrendUp size={14} className="text-green-600" />
              TOP GAINERS
            </h4>
            <div className="space-y-2">
              {marketData?.topGainers.slice(0, 3).map((security) => (
                <div key={security.symbol} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                  <div>
                    <div className="font-medium text-sm">{security.symbol}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-[120px]">
                      {security.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-sm">
                      {formatCurrency(security.price)}
                    </div>
                    <div className="text-xs text-green-600">
                      +{security.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Losers */}
          <div>
            <h4 className="font-medium mb-3 text-sm text-muted-foreground flex items-center gap-2">
              <TrendDown size={14} className="text-red-600" />
              TOP LOSERS
            </h4>
            <div className="space-y-2">
              {marketData?.topLosers.slice(0, 3).map((security) => (
                <div key={security.symbol} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                  <div>
                    <div className="font-medium text-sm">{security.symbol}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-[120px]">
                      {security.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-sm">
                      {formatCurrency(security.price)}
                    </div>
                    <div className="text-xs text-red-600">
                      {security.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Status */}
        <div className="flex items-center justify-center pt-2 border-t">
          <Badge variant="secondary" className="text-xs">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Market Open
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}