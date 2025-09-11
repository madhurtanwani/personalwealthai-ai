import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { PieChart, TrendUp, DollarSign, Building, Coins, Droplets, ArrowRight, Info } from '@phosphor-icons/react'
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

interface UserProfile {
  age: number
  income: string
  riskTolerance: string
  investmentGoals: string[]
  experience: string
  taxBracket: string
  investmentHorizon: string
  additionalInfo?: string
}

interface Investment {
  name: string
  type: 'stock' | 'mutual_fund' | 'etf' | 'bond' | 'reit' | 'fd' | 'gold'
  category: 'equity' | 'debt' | 'realestate' | 'commodities' | 'liquid'
  allocation: number
  expectedReturn: string
  expenseRatio?: string
  taxImplication: string
  riskLevel: 'Low' | 'Medium' | 'High'
  description: string
}

interface Portfolio {
  totalAmount: number
  investments: Investment[]
  allocation: {
    equity: number
    debt: number
    realestate: number
    commodities: number
    liquid: number
  }
  expectedReturn: string
  taxEfficiency: string
}

interface PortfolioRecommendationProps {
  userProfile: UserProfile
  strategy: string
  onComplete: (portfolio: Portfolio) => void
}

export function PortfolioRecommendation({ userProfile, strategy, onComplete }: PortfolioRecommendationProps) {
  const [isGenerating, setIsGenerating] = useState(true)
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [customAllocation, setCustomAllocation] = useState<any>(null)
  const [investmentAmount, setInvestmentAmount] = useState([100000])

  useEffect(() => {
    generatePortfolio()
  }, [])

  const generatePortfolio = async () => {
    setIsGenerating(true)
    
    // Simulate portfolio generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const generatedPortfolio = createPersonalizedPortfolio(userProfile, strategy, investmentAmount[0])
    setPortfolio(generatedPortfolio)
    setCustomAllocation(generatedPortfolio.allocation)
    setIsGenerating(false)
  }

  const createPersonalizedPortfolio = (profile: UserProfile, strategyId: string, amount: number): Portfolio => {
    let allocation: any
    let investments: Investment[] = []

    // Base allocation based on strategy
    if (strategyId.includes('conservative') || strategyId.includes('debt')) {
      allocation = { equity: 30, debt: 50, realestate: 10, commodities: 5, liquid: 5 }
    } else if (strategyId.includes('moderate') || strategyId.includes('balanced')) {
      allocation = { equity: 60, debt: 25, realestate: 10, commodities: 3, liquid: 2 }
    } else {
      allocation = { equity: 80, debt: 10, realestate: 5, commodities: 3, liquid: 2 }
    }

    // Generate specific investments
    if (allocation.equity > 0) {
      investments.push(
        {
          name: 'HDFC Top 100 Fund',
          type: 'mutual_fund',
          category: 'equity',
          allocation: allocation.equity * 0.4,
          expectedReturn: '12-15%',
          expenseRatio: '1.05%',
          taxImplication: 'LTCG: 10% above ₹1L',
          riskLevel: 'Medium',
          description: 'Large-cap equity fund for stable growth'
        },
        {
          name: 'Nippon India Small Cap Fund',
          type: 'mutual_fund',
          category: 'equity',
          allocation: allocation.equity * 0.3,
          expectedReturn: '15-20%',
          expenseRatio: '1.82%',
          taxImplication: 'LTCG: 10% above ₹1L',
          riskLevel: 'High',
          description: 'Small-cap fund for high growth potential'
        },
        {
          name: 'Motilal Oswal NASDAQ 100 ETF',
          type: 'etf',
          category: 'equity',
          allocation: allocation.equity * 0.3,
          expectedReturn: '10-14%',
          expenseRatio: '0.30%',
          taxImplication: 'LTCG: 10% above ₹1L',
          riskLevel: 'Medium',
          description: 'International diversification via US markets'
        }
      )
    }

    if (allocation.debt > 0) {
      investments.push(
        {
          name: 'ICICI Prudential Corporate Bond Fund',
          type: 'mutual_fund',
          category: 'debt',
          allocation: allocation.debt * 0.6,
          expectedReturn: '7-9%',
          expenseRatio: '0.52%',
          taxImplication: 'As per income tax slab',
          riskLevel: 'Low',
          description: 'High-grade corporate bonds for stable income'
        },
        {
          name: 'SBI Magnum Gilt Fund',
          type: 'mutual_fund',
          category: 'debt',
          allocation: allocation.debt * 0.4,
          expectedReturn: '6-8%',
          expenseRatio: '0.85%',
          taxImplication: 'As per income tax slab',
          riskLevel: 'Low',
          description: 'Government securities for capital safety'
        }
      )
    }

    if (allocation.realestate > 0) {
      investments.push({
        name: 'Embassy Office Parks REIT',
        type: 'reit',
        category: 'realestate',
        allocation: allocation.realestate,
        expectedReturn: '8-12%',
        taxImplication: 'Dividend: TDS applicable',
        riskLevel: 'Medium',
        description: 'Commercial real estate exposure'
      })
    }

    if (allocation.commodities > 0) {
      investments.push({
        name: 'SBI Gold ETF',
        type: 'etf',
        category: 'commodities',
        allocation: allocation.commodities,
        expectedReturn: '6-10%',
        expenseRatio: '0.75%',
        taxImplication: 'LTCG: 20% with indexation',
        riskLevel: 'Medium',
        description: 'Gold exposure for inflation hedge'
      })
    }

    if (allocation.liquid > 0) {
      investments.push({
        name: 'HDFC Liquid Fund',
        type: 'mutual_fund',
        category: 'liquid',
        allocation: allocation.liquid,
        expectedReturn: '4-6%',
        expenseRatio: '0.21%',
        taxImplication: 'As per income tax slab',
        riskLevel: 'Low',
        description: 'Liquid fund for emergency needs'
      })
    }

    return {
      totalAmount: amount,
      investments,
      allocation,
      expectedReturn: strategyId.includes('conservative') ? '8-12%' : strategyId.includes('moderate') ? '10-15%' : '12-18%',
      taxEfficiency: 'Optimized'
    }
  }

  const handleAllocationChange = (category: string, value: number[]) => {
    setCustomAllocation((prev: any) => ({
      ...prev,
      [category]: value[0]
    }))
  }

  const pieData = portfolio ? [
    { name: 'Equity', value: portfolio.allocation.equity, color: '#3b82f6' },
    { name: 'Debt', value: portfolio.allocation.debt, color: '#10b981' },
    { name: 'Real Estate', value: portfolio.allocation.realestate, color: '#f59e0b' },
    { name: 'Commodities', value: portfolio.allocation.commodities, color: '#ef4444' },
    { name: 'Liquid', value: portfolio.allocation.liquid, color: '#8b5cf6' }
  ].filter(item => item.value > 0) : []

  const barData = portfolio ? [
    { category: 'Equity', current: portfolio.allocation.equity, expected: 14 },
    { category: 'Debt', current: portfolio.allocation.debt, expected: 8 },
    { category: 'Real Estate', current: portfolio.allocation.realestate, expected: 10 },
    { category: 'Commodities', current: portfolio.allocation.commodities, expected: 7 },
    { category: 'Liquid', current: portfolio.allocation.liquid, expected: 5 }
  ].filter(item => item.current > 0) : []

  if (isGenerating) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart size={24} className="text-primary animate-pulse" />
              Generating Your Portfolio
            </CardTitle>
            <CardDescription>
              Creating specific investment recommendations based on your selected strategy
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-16 w-full" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!portfolio) return null

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Your Personalized Portfolio</h2>
        <p className="text-muted-foreground">
          Specific investment recommendations optimized for tax efficiency and returns
        </p>
      </div>

      {/* Investment Amount Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign size={20} />
            Investment Amount
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Initial Investment</Label>
              <Badge variant="secondary">₹{investmentAmount[0].toLocaleString('en-IN')}</Badge>
            </div>
            <Slider
              value={investmentAmount}
              onValueChange={setInvestmentAmount}
              max={1000000}
              min={50000}
              step={10000}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>₹50,000</span>
              <span>₹10,00,000</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Portfolio Summary */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Portfolio Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Total Investment</span>
                <span className="font-semibold">₹{portfolio.totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Expected Returns</span>
                <span className="font-semibold text-primary">{portfolio.expectedReturn}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Tax Efficiency</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {portfolio.taxEfficiency}
                </Badge>
              </div>
            </div>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="h-3 w-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Investments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Investment Breakdown</CardTitle>
            <CardDescription>
              Specific securities recommended for your portfolio
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="investments" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="investments">Investments</TabsTrigger>
                <TabsTrigger value="allocation">Allocation</TabsTrigger>
                <TabsTrigger value="returns">Returns</TabsTrigger>
              </TabsList>
              
              <TabsContent value="investments" className="mt-4">
                <div className="space-y-4">
                  {portfolio.investments.map((investment, index) => (
                    <Card key={index} className="border-l-4 border-l-primary">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold">{investment.name}</h4>
                            <p className="text-sm text-muted-foreground">{investment.description}</p>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline" className="mb-1">
                              {investment.allocation}%
                            </Badge>
                            <p className="text-sm font-medium">
                              ₹{((portfolio.totalAmount * investment.allocation) / 100).toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Expected Return: </span>
                            <span className="font-medium text-primary">{investment.expectedReturn}</span>
                          </div>
                          {investment.expenseRatio && (
                            <div>
                              <span className="text-muted-foreground">Expense Ratio: </span>
                              <span className="font-medium">{investment.expenseRatio}</span>
                            </div>
                          )}
                          <div className="col-span-2">
                            <span className="text-muted-foreground">Tax: </span>
                            <span className="font-medium">{investment.taxImplication}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="allocation" className="mt-4">
                <div className="space-y-6">
                  {Object.entries(portfolio.allocation).map(([category, value]) => {
                    if (value === 0) return null
                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="capitalize">{category.replace('realestate', 'Real Estate')}</Label>
                          <span className="text-sm font-medium">{value}%</span>
                        </div>
                        <Slider
                          value={[customAllocation?.[category] || value]}
                          onValueChange={(val) => handleAllocationChange(category, val)}
                          max={category === 'equity' ? 90 : 60}
                          min={0}
                          step={5}
                          className="w-full"
                        />
                      </div>
                    )
                  })}
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Info size={16} className="text-primary" />
                      <span className="text-sm font-medium">Allocation Tips</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Adjusting allocation will affect your risk-return profile. Higher equity allocation increases potential returns but also volatility.
                    </p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="returns" className="mt-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Bar dataKey="current" fill="#3b82f6" name="Expected Return" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-4 p-4 bg-primary/5 rounded-lg">
                  <h4 className="font-medium mb-2">Return Projection</h4>
                  <p className="text-sm text-muted-foreground">
                    Based on historical performance and current market conditions, your portfolio is expected 
                    to generate returns in the range of <span className="font-semibold text-primary">{portfolio.expectedReturn}</span> annually.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center pt-6">
        <Button 
          size="lg" 
          onClick={() => onComplete(portfolio)}
          className="px-8"
        >
          Proceed to Investment
          <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  )
}