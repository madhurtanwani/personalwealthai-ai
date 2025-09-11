import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendUp, Brain, Shield, Target, PieChart, CheckCircle } from '@phosphor-icons/react'

interface WelcomeScreenProps {
  onComplete: () => void
}

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced algorithms analyze your financial profile and market conditions'
    },
    {
      icon: Shield,
      title: 'Tax Optimized',
      description: 'Strategies optimized for Indian tax laws and regulations'
    },
    {
      icon: PieChart,
      title: 'Diversified Portfolio',
      description: 'Balanced exposure across equity, debt, real estate, and commodities'
    },
    {
      icon: Target,
      title: 'Direct Investment',
      description: 'Seamless integration with leading Indian brokers'
    }
  ]

  const benefits = [
    'Professional portfolio management for retail investors',
    'Personalized strategies based on your risk profile',
    'Tax-efficient investment recommendations',
    'Direct broker integration for seamless investing',
    'Continuous monitoring and rebalancing alerts'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center">
              <TrendUp size={32} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">InvestAI</h1>
              <Badge variant="secondary" className="mt-1">AI-Powered Portfolio Management</Badge>
            </div>
          </div>
          
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Your Personal Investment Assistant
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get personalized investment strategies powered by AI, optimized for the Indian market, 
            and execute them seamlessly through your preferred broker.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-2 hover:border-primary/20 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain size={24} className="text-primary" />
                How It Works
              </CardTitle>
              <CardDescription>
                Simple 4-step process to your optimized portfolio
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">1</div>
                <div>
                  <h4 className="font-medium">Financial Profile</h4>
                  <p className="text-sm text-muted-foreground">Tell us about your goals, risk tolerance, and preferences</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">2</div>
                <div>
                  <h4 className="font-medium">AI Strategy</h4>
                  <p className="text-sm text-muted-foreground">Our AI generates personalized investment strategies</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">3</div>
                <div>
                  <h4 className="font-medium">Portfolio Design</h4>
                  <p className="text-sm text-muted-foreground">Review and customize your recommended portfolio</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">4</div>
                <div>
                  <h4 className="font-medium">Invest</h4>
                  <p className="text-sm text-muted-foreground">Execute trades through your broker integration</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-accent/20 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle size={24} className="text-accent" />
                Why Choose InvestAI
              </CardTitle>
              <CardDescription>
                Professional-grade investment management for everyone
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="text-center p-4 hover:shadow-md transition-shadow">
                <Icon size={32} className="mx-auto text-primary mb-3" />
                <h4 className="font-medium text-sm mb-2">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            onClick={onComplete}
            className="px-8 py-6 text-lg font-semibold"
          >
            Start Building Your Portfolio
            <TrendUp size={20} className="ml-2" />
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Takes approximately 5-10 minutes • No signup required to explore
          </p>
        </div>
      </div>
    </div>
  )
}