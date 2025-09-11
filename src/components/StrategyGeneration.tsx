import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Progress } from '@/components/ui/progress'
import { Brain, TrendUp, Shield, PieChart, CheckCircle, ArrowRight } from '@phosphor-icons/react'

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

interface Strategy {
  id: string
  name: string
  description: string
  riskLevel: 'Low' | 'Medium' | 'High'
  expectedReturn: string
  allocation: {
    equity: number
    debt: number
    realestate: number
    commodities: number
    liquid: number
  }
  highlights: string[]
  suitability: string
}

interface StrategyGenerationProps {
  userProfile: UserProfile
  onComplete: (strategy: string) => void
}

export function StrategyGeneration({ userProfile, onComplete }: StrategyGenerationProps) {
  const [isGenerating, setIsGenerating] = useState(true)
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    generateStrategies()
  }, [])

  const generateStrategies = async () => {
    setIsGenerating(true)
    setProgress(0)

    // Simulate AI processing with progress updates
    const progressSteps = [
      { message: 'Analyzing your financial profile...', progress: 20 },
      { message: 'Evaluating market conditions...', progress: 40 },
      { message: 'Calculating optimal allocations...', progress: 60 },
      { message: 'Generating personalized strategies...', progress: 80 },
      { message: 'Finalizing recommendations...', progress: 100 }
    ]

    for (const step of progressSteps) {
      await new Promise(resolve => setTimeout(resolve, 800))
      setProgress(step.progress)
    }

    // Generate strategies based on user profile
    const generatedStrategies = generatePersonalizedStrategies(userProfile)
    setStrategies(generatedStrategies)
    setIsGenerating(false)
  }

  const generatePersonalizedStrategies = (profile: UserProfile): Strategy[] => {
    const strategies: Strategy[] = []

    if (profile.riskTolerance === 'conservative') {
      strategies.push({
        id: 'conservative-balanced',
        name: 'Conservative Balanced',
        description: 'A stable, low-risk approach focusing on capital preservation with steady returns',
        riskLevel: 'Low',
        expectedReturn: '8-12%',
        allocation: {
          equity: 30,
          debt: 50,
          realestate: 10,
          commodities: 5,
          liquid: 5
        },
        highlights: [
          '50% allocation to government and high-grade corporate bonds',
          'Conservative equity exposure through large-cap funds',
          'Tax-saving ELSS funds for Section 80C benefits',
          'Emergency fund in liquid instruments'
        ],
        suitability: 'Perfect for risk-averse investors prioritizing capital safety'
      })

      strategies.push({
        id: 'debt-focused',
        name: 'Debt-Focused Stability',
        description: 'Maximum stability with predominant fixed-income investments',
        riskLevel: 'Low',
        expectedReturn: '7-10%',
        allocation: {
          equity: 20,
          debt: 60,
          realestate: 5,
          commodities: 10,
          liquid: 5
        },
        highlights: [
          '60% in high-grade bonds and debt mutual funds',
          'Gold allocation for inflation hedge',
          'Minimal equity exposure through dividend yield stocks',
          'Tax-efficient debt fund selection'
        ],
        suitability: 'Ideal for near-retirement or very conservative investors'
      })
    } else if (profile.riskTolerance === 'moderate') {
      strategies.push({
        id: 'balanced-growth',
        name: 'Balanced Growth',
        description: 'Optimal balance between growth and stability for long-term wealth creation',
        riskLevel: 'Medium',
        expectedReturn: '10-15%',
        allocation: {
          equity: 60,
          debt: 25,
          realestate: 10,
          commodities: 3,
          liquid: 2
        },
        highlights: [
          '60% equity through mix of large-cap, mid-cap, and international funds',
          'REITs and InvITs for real estate exposure',
          'Balanced debt allocation for stability',
          'Tax-optimized mutual fund selection'
        ],
        suitability: 'Great for investors with 5+ year investment horizon'
      })

      strategies.push({
        id: 'diversified-moderate',
        name: 'Diversified Moderate',
        description: 'Well-diversified approach across all asset classes',
        riskLevel: 'Medium',
        expectedReturn: '9-14%',
        allocation: {
          equity: 50,
          debt: 30,
          realestate: 15,
          commodities: 3,
          liquid: 2
        },
        highlights: [
          'Balanced equity-debt allocation',
          'Strong real estate component via REITs',
          'International diversification',
          'Tax-efficient structured products'
        ],
        suitability: 'Perfect for balanced approach to wealth building'
      })
    } else { // aggressive
      strategies.push({
        id: 'growth-focused',
        name: 'Growth-Focused Aggressive',
        description: 'High-growth strategy with substantial equity allocation for maximum returns',
        riskLevel: 'High',
        expectedReturn: '12-18%',
        allocation: {
          equity: 80,
          debt: 10,
          realestate: 5,
          commodities: 3,
          liquid: 2
        },
        highlights: [
          '80% equity across large-cap, mid-cap, small-cap, and international',
          'Growth-oriented mutual funds and ETFs',
          'Minimal debt allocation for emergency liquidity',
          'Tax-loss harvesting opportunities'
        ],
        suitability: 'Best for young investors with long investment horizon'
      })

      strategies.push({
        id: 'equity-plus',
        name: 'Equity Plus',
        description: 'Maximum growth potential with diversified equity exposure',
        riskLevel: 'High',
        expectedReturn: '13-20%',
        allocation: {
          equity: 75,
          debt: 15,
          realestate: 7,
          commodities: 2,
          liquid: 1
        },
        highlights: [
          'Heavy equity allocation with sector diversification',
          'International equity exposure',
          'Real estate through growth REITs',
          'Tactical debt allocation for rebalancing'
        ],
        suitability: 'Ideal for experienced investors seeking high returns'
      })
    }

    return strategies.slice(0, 2) // Return top 2 strategies
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-green-100 text-green-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'High': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (isGenerating) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Brain size={24} className="text-primary animate-pulse" />
              AI Strategy Generation
            </CardTitle>
            <CardDescription>
              Our AI is analyzing your profile and generating personalized investment strategies
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <Card key={i} className="border-dashed">
                  <CardHeader>
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-full" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-3 w-full" />
                      <Skeleton className="h-3 w-4/5" />
                      <Skeleton className="h-3 w-3/4" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Personalized Investment Strategies</h2>
        <p className="text-muted-foreground">
          Based on your profile, our AI has generated these tailored investment strategies
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {strategies.map((strategy) => (
          <Card 
            key={strategy.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedStrategy === strategy.id 
                ? 'border-primary ring-2 ring-primary/20' 
                : 'border-border hover:border-primary/30'
            }`}
            onClick={() => setSelectedStrategy(strategy.id)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {selectedStrategy === strategy.id && <CheckCircle size={20} className="text-primary" />}
                    {strategy.name}
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {strategy.description}
                  </CardDescription>
                </div>
                <Badge variant="secondary" className={getRiskColor(strategy.riskLevel)}>
                  {strategy.riskLevel} Risk
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">Expected Returns</span>
                <span className="text-lg font-semibold text-primary">{strategy.expectedReturn}</span>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium flex items-center gap-2">
                  <PieChart size={16} />
                  Asset Allocation
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Equity</span>
                    <span className="font-medium">{strategy.allocation.equity}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${strategy.allocation.equity}%` }}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div>Debt: {strategy.allocation.debt}%</div>
                  <div>Real Estate: {strategy.allocation.realestate}%</div>
                  <div>Commodities: {strategy.allocation.commodities}%</div>
                  <div>Liquid: {strategy.allocation.liquid}%</div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-sm">Key Highlights</h4>
                <ul className="space-y-1">
                  {strategy.highlights.slice(0, 3).map((highlight, index) => (
                    <li key={index} className="text-xs text-muted-foreground flex items-start gap-1">
                      <CheckCircle size={12} className="text-primary mt-0.5 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-primary/5 rounded-lg">
                <p className="text-sm text-primary font-medium">
                  {strategy.suitability}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedStrategy && (
        <div className="flex justify-center">
          <Button 
            size="lg" 
            onClick={() => onComplete(selectedStrategy)}
            className="px-8"
          >
            Continue with Selected Strategy
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      )}
    </div>
  )
}