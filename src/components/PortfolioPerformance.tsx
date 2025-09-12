import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigg
import { PortfolioRebalancing } from '@/compo
  TrendUp, 
  DollarSign, 
  PieChar
  TrendUp, 
  TrendDown, 
  DollarSign, 
  Calendar,
  PieChart,
  BarChart,
  Activity,
  Target,
  name: st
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
i

interface PerformanceData {
  totalValue: number
  totalGainLoss: number
  gainLossPercent: number
  dayChange: number
  dayChangePercent: number
  const [isLoading, setIsLoadi
  lastUpdated: string
}

interface PerformanceMetrics {
  '1D': number
    '3M': 8.45
  '1M': number
  }
  '1Y': number
  const fetchPo
}

export function PortfolioPerformance() {
  const [portfolio] = useKV<any>('user-portfolio', null)
  const [performanceData, setPerformanceData] = useKV<PerformanceData | null>('portfolio-performance', null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState<keyof PerformanceMetrics>('1D')

  // Mock performance metrics for different time periods
  const performanceMetrics: PerformanceMetrics = {
    '1D': 0.85,
    '1W': 2.34,
    '1M': -1.23,
        name: '
    '1Y': 12.67,
        purchase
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
    
        purchasePrice: 235.20,
        allocation: 40,
        sector: 'Broad Market'
    cons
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

        purchasePrice: 79.45,
      style: 'currency'
        sector: 'Bonds'
    }).f
      {
  const formatPercent 
        name: 'Vanguard Real Estate ETF',
  }
        currentPrice: 92.34,
        purchasePrice: 88.67,
        allocation: 10,
          <CardTitle>Portfoli
      }
     

    const totalValue = mockHoldings.reduce((sum, holding) => 
      sum + (holding.shares * holding.currentPrice), 0
     
    
    const totalCost = mockHoldings.reduce((sum, holding) => 
      sum + (holding.shares * holding.purchasePrice), 0
     

    const totalGainLoss = totalValue - totalCost
    const gainLossPercent = (totalGainLoss / totalCost) * 100

    const newPerformanceData: PerformanceData = {
      totalValue,
      totalGainLoss,
      gainLossPercent,
      dayChange: totalValue * 0.0085, // Mock 0.85% daily change
          <CardContent classN
              <div>
                <p className="text-lg font-
     

              </div>
            </div>
   

      <Tabs value={
          <TabsTrigger value="overview">
          <TabsTrigger val
     
        <TabsCont

              <CardDescription>Current distrib
            <CardContent>
                {perform
                  cons
                  const isPosi
                  ret
   

                          </Badge>
                            <p className
                          </div>
   

                   
            
            
                    
                      </div>
                  )
              </div>
          </Card>

          <Card>
              <CardTitle>Individual Holdings</CardTitle>
            </Ca
              <div cla
             
     
   

                    </tr>
            
            
                    
                      const isPositive = gainLoss >= 0
                      return (
                          <td className="py-
                      
                     
                     
                          <td classNa
                            {formatCurrency
                          <td className={`py-3 text-right ${isPositiv
                              {isPositive ? <ArrowUp size={12} /
                  
                        </tr>
                
                </tabl
            <
     
   

              <CardDescription>Returns across different t

          
                    selectedPer
                    <CardContent c
                      <p className={`text-lg font-bold ${return_ >= 0 ? 'tex
              
                  </Card>
              </div>
              <div 
                <p className="text-sm text-muted-foreground">
                  with a return of {formatPercent(performanceMetrics[selectedPeriod])}. 
                    
                  }
              </di
          </Card>


      </Tabs>
      {/* Action Buttons */}
        <Button onClick={fetchPortfolioData} disabled={isLoadin
          Refresh D
        <Button variant="outline">
          View Full Report
        <Button 
          onClick={(
          <Target size={16} className="mr-2" />
        </Button>
    </div>
}



















































































































































































































