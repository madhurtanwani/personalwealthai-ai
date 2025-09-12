import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Target, 
  TrendUp, 
  TrendDown, 
  ArrowRight,
  CheckCircle,
  AlertTriangle
} from '@phosphor-icons/react'

interface RebalanceRecommendation {
  symbol: string
  name: string
  currentAllocation: number
  targetAllocation: number
  difference: number
  action: 'buy' | 'sell' | 'hold'
  amount: number
}

export function PortfolioRebalancing() {
  const [isRebalancing, setIsRebalancing] = useState(false)
  const [lastRebalance] = useKV<string | null>('last-rebalance', null)

  // Mock rebalancing recommendations
  const recommendations: RebalanceRecommendation[] = [
    {
      symbol: 'VTI',
      name: 'Vanguard Total Stock Market ETF',
      currentAllocation: 45,
      targetAllocation: 40,
      difference: -5,
      action: 'sell',
      amount: 1250
    },
    {
      symbol: 'VTIAX',
      name: 'Vanguard Total International Stock',
      currentAllocation: 25,
      targetAllocation: 30,
      difference: 5,
      action: 'buy',
      amount: 1250
    },
    {
      symbol: 'BND',
      name: 'Vanguard Total Bond Market ETF',
      currentAllocation: 20,
      targetAllocation: 20,
      difference: 0,
      action: 'hold',
      amount: 0
    },
    {
      symbol: 'VNQ',
      name: 'Vanguard Real Estate ETF',
      currentAllocation: 10,
      targetAllocation: 10,
      difference: 0,
      action: 'hold',
      amount: 0
    }
  ]

  const needsRebalancing = recommendations.some(rec => Math.abs(rec.difference) > 2)
  const totalRebalanceAmount = recommendations
    .filter(rec => rec.action !== 'hold')
    .reduce((sum, rec) => sum + Math.abs(rec.amount), 0)

  const handleRebalance = async () => {
    setIsRebalancing(true)
    
    // Simulate rebalancing process
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Update last rebalance date
    const [, setLastRebalance] = useKV('last-rebalance', null)
    setLastRebalance(new Date().toISOString())
    
    setIsRebalancing(false)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getActionIcon = (action: RebalanceRecommendation['action']) => {
    switch (action) {
      case 'buy':
        return <TrendUp size={16} className="text-green-600" />
      case 'sell':
        return <TrendDown size={16} className="text-red-600" />
      case 'hold':
        return <CheckCircle size={16} className="text-green-600" />
    }
  }

  const getActionColor = (action: RebalanceRecommendation['action']) => {
    switch (action) {
      case 'buy':
        return 'text-green-600'
      case 'sell':
        return 'text-red-600'
      case 'hold':
        return 'text-muted-foreground'
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target size={20} />
              Portfolio Rebalancing
            </CardTitle>
            <CardDescription>
              Maintain your target allocation to optimize returns
            </CardDescription>
          </div>
          {needsRebalancing && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <AlertTriangle size={12} />
              Action Needed
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {needsRebalancing ? (
          <div className="space-y-6">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={16} className="text-amber-600" />
                <h4 className="font-medium text-amber-800">Rebalancing Recommended</h4>
              </div>
              <p className="text-sm text-amber-700">
                Your portfolio has drifted from your target allocation. 
                Consider rebalancing to maintain your desired risk profile.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Recommended Actions</h4>
              {recommendations.map((rec) => (
                <div key={rec.symbol} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getActionIcon(rec.action)}
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono text-xs">
                          {rec.symbol}
                        </Badge>
                        <span className="font-medium">{rec.name}</span>
                      </div>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-4 text-sm">
                          <span>Current: {rec.currentAllocation}%</span>
                          <ArrowRight size={12} className="text-muted-foreground" />
                          <span>Target: {rec.targetAllocation}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={rec.currentAllocation} className="w-20 h-2" />
                          <span className="text-xs text-muted-foreground">→</span>
                          <Progress value={rec.targetAllocation} className="w-20 h-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${getActionColor(rec.action)}`}>
                      {rec.action.toUpperCase()}
                    </p>
                    {rec.amount > 0 && (
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(rec.amount)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium">Total Rebalancing Amount</p>
                <p className="text-sm text-muted-foreground">
                  Trades needed to reach target allocation
                </p>
              </div>
              <p className="text-xl font-bold">{formatCurrency(totalRebalanceAmount)}</p>
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={handleRebalance} 
                disabled={isRebalancing}
                className="flex-1"
              >
                {isRebalancing ? (
                  <>
                    <div className="animate-spin mr-2 h-4 w-4 border-2 border-background border-t-transparent rounded-full" />
                    Rebalancing...
                  </>
                ) : (
                  <>
                    <Target size={16} className="mr-2" />
                    Execute Rebalancing
                  </>
                )}
              </Button>
              <Button variant="outline">
                Schedule for Later
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle size={48} className="mx-auto text-green-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Portfolio is Balanced</h3>
            <p className="text-muted-foreground mb-4">
              Your portfolio is within target allocation ranges. No action needed at this time.
            </p>
            {lastRebalance && (
              <p className="text-sm text-muted-foreground">
                Last rebalanced: {new Date(lastRebalance).toLocaleDateString()}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}