import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { MagnifyingGlass, TrendUp, TrendDown, Star } from '@phosphor-icons/react'
import { dataService, type SecurityData, type StockData, type MutualFundData, type ETFData } from '@/services/dataService'

interface SecuritySearchProps {
  onSelectSecurity?: (security: SecurityData) => void
  selectedSecurities?: SecurityData[]
  className?: string
}

export function SecuritySearch({ onSelectSecurity, selectedSecurities = [], className }: SecuritySearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SecurityData[]>([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'all' | 'stock' | 'mutual_fund' | 'etf'>('all')

  const searchSecurities = async (query: string, type?: 'stock' | 'mutual_fund' | 'etf') => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setLoading(true)
    try {
      const results = await dataService.searchSecurities(query, type)
      setSearchResults(results)
    } catch (error) {
      console.error('Search failed:', error)
      setSearchResults([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      const type = activeTab === 'all' ? undefined : activeTab
      searchSecurities(searchQuery, type)
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [searchQuery, activeTab])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `₹${(value / 1e12).toFixed(1)}T`
    if (value >= 1e9) return `₹${(value / 1e9).toFixed(1)}B`
    if (value >= 1e7) return `₹${(value / 1e7).toFixed(1)}Cr`
    return `₹${(value / 1e5).toFixed(1)}L`
  }

  const renderSecurityCard = (security: SecurityData) => {
    const isSelected = selectedSecurities.some(s => s.symbol === security.symbol)
    const isPositive = security.changePercent >= 0

    return (
      <Card 
        key={security.symbol} 
        className={`cursor-pointer transition-all hover:shadow-md ${
          isSelected ? 'ring-2 ring-primary' : ''
        }`}
        onClick={() => onSelectSecurity?.(security)}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-sm">{security.symbol}</h4>
                <Badge variant="outline" className="text-xs">
                  {security.type.replace('_', ' ').toUpperCase()}
                </Badge>
                {security.type === 'mutual_fund' && (security as MutualFundData).rating && (
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-yellow-500 fill-current" />
                    <span className="text-xs">{(security as MutualFundData).rating}</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">{security.name}</p>
            </div>
            <div className="text-right">
              <div className="font-semibold">
                {security.type === 'mutual_fund' 
                  ? formatCurrency((security as MutualFundData).nav)
                  : formatCurrency(security.price)
                }
              </div>
              <div className={`flex items-center gap-1 text-xs ${
                isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                {isPositive ? <TrendUp size={12} /> : <TrendDown size={12} />}
                <span>{Math.abs(security.changePercent).toFixed(2)}%</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {security.type === 'stock' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Market Cap: </span>
                  <span className="font-medium">
                    {formatMarketCap((security as StockData).market_cap)}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">P/E: </span>
                  <span className="font-medium">{(security as StockData).pe_ratio || 'N/A'}</span>
                </div>
              </div>
            )}

            {security.type === 'mutual_fund' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Expense Ratio: </span>
                  <span className="font-medium">{(security as MutualFundData).expense_ratio}%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">AUM: </span>
                  <span className="font-medium">
                    {formatMarketCap((security as MutualFundData).aum)}
                  </span>
                </div>
              </div>
            )}

            {security.type === 'etf' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Tracking: </span>
                  <span className="font-medium">{(security as ETFData).tracking_index}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Expense: </span>
                  <span className="font-medium">{(security as ETFData).expense_ratio}%</span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{security.exchange}</span>
              {security.sector && <span>{security.sector}</span>}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className={className}>
      <div className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <MagnifyingGlass size={20} className="absolute left-3 top-3 text-muted-foreground" />
          <Input
            placeholder="Search stocks, mutual funds, ETFs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Tabs for filtering */}
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="stock">Stocks</TabsTrigger>
            <TabsTrigger value="mutual_fund">Mutual Funds</TabsTrigger>
            <TabsTrigger value="etf">ETFs</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4">
            {loading ? (
              <div className="grid gap-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-3 w-32" />
                        </div>
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-16" />
                          <Skeleton className="h-3 w-12" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-3 w-16" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="grid gap-3">
                {searchResults.map(renderSecurityCard)}
              </div>
            ) : searchQuery ? (
              <div className="text-center py-8 text-muted-foreground">
                <MagnifyingGlass size={48} className="mx-auto mb-2 opacity-50" />
                <p>No securities found for "{searchQuery}"</p>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <MagnifyingGlass size={48} className="mx-auto mb-2 opacity-50" />
                <p>Start typing to search for securities</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {selectedSecurities.length > 0 && (
          <div className="pt-4 border-t">
            <h4 className="font-medium text-sm mb-2">Selected Securities ({selectedSecurities.length})</h4>
            <div className="flex flex-wrap gap-2">
              {selectedSecurities.map((security) => (
                <Badge key={security.symbol} variant="secondary" className="text-xs">
                  {security.symbol}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}