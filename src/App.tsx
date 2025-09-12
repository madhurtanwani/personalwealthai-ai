import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { useNotificationScheduler } from '@/hooks/useNotificationScheduler'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendUp, Brain, Target, ArrowRight, Shield, PieChart, Bell } from '@phosphor-icons/react'
import { WelcomeScreen } from '@/components/WelcomeScreen'
import { FinancialProfile } from '@/components/FinancialProfile'
import { StrategyGeneration } from '@/components/StrategyGeneration'
import { PortfolioRecommendation } from '@/components/PortfolioRecommendation'
import { BrokerIntegration } from '@/components/BrokerIntegration'
import { PortfolioPerformance } from '@/components/PortfolioPerformance'
import { NotificationSettings } from '@/components/NotificationSettings'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type AppStep = 'welcome' | 'profile' | 'strategy' | 'portfolio' | 'broker' | 'dashboard'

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

function App() {
  const [currentStep, setCurrentStep] = useKV<AppStep>('current-step', 'welcome')
  const [userProfile, setUserProfile] = useKV<UserProfile | null>('user-profile', null)
  const [selectedStrategy, setSelectedStrategy] = useKV<string | null>('selected-strategy', null)
  const [portfolio, setPortfolio] = useKV<any>('user-portfolio', null)
  const [dashboardTab, setDashboardTab] = useState('performance')

  // Initialize notification scheduler
  const notificationScheduler = useNotificationScheduler()

  const steps = [
    { id: 'welcome', title: 'Welcome', icon: TrendUp },
    { id: 'profile', title: 'Profile', icon: Shield },
    { id: 'strategy', title: 'Strategy', icon: Brain },
    { id: 'portfolio', title: 'Portfolio', icon: PieChart },
    { id: 'broker', title: 'Invest', icon: Target },
  ]

  const getCurrentStepIndex = () => {
    return steps.findIndex(step => step.id === currentStep)
  }

  const progress = ((getCurrentStepIndex() + 1) / steps.length) * 100

  const handleStepComplete = (nextStep: AppStep, data?: any) => {
    if (data) {
      if (nextStep === 'strategy') setUserProfile(data)
      if (nextStep === 'portfolio') setSelectedStrategy(data)
      if (nextStep === 'broker') setPortfolio(data)
    }
    setCurrentStep(nextStep)
  }

  if (currentStep === 'welcome') {
    return <WelcomeScreen onComplete={() => handleStepComplete('profile')} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Progress */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <TrendUp size={20} className="text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold">InvestAI</h1>
            </div>
            <Badge variant="secondary" className="text-sm">
              Step {getCurrentStepIndex() + 1} of {steps.length}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step indicators */}
          <div className="flex items-center justify-between mt-4">
            {steps.map((step, index) => {
              const isActive = step.id === currentStep
              const isCompleted = index < getCurrentStepIndex()
              const Icon = step.icon
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : isCompleted 
                        ? 'bg-muted text-muted-foreground' 
                        : 'text-muted-foreground'
                  }`}>
                    <Icon size={16} />
                    <span className="hidden sm:inline">{step.title}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight size={16} className="mx-2 text-muted-foreground" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {currentStep === 'profile' && (
          <FinancialProfile 
            initialData={userProfile}
            onComplete={(data) => handleStepComplete('strategy', data)} 
          />
        )}
        
        {currentStep === 'strategy' && (
          <StrategyGeneration 
            userProfile={userProfile!}
            onComplete={(strategy) => handleStepComplete('portfolio', strategy)} 
          />
        )}
        
        {currentStep === 'portfolio' && (
          <PortfolioRecommendation 
            userProfile={userProfile!}
            strategy={selectedStrategy!}
            onComplete={(portfolio) => handleStepComplete('broker', portfolio)} 
          />
        )}
        
        {currentStep === 'broker' && (
          <BrokerIntegration 
            portfolio={portfolio}
            onComplete={() => handleStepComplete('dashboard')} 
          />
        )}

        {currentStep === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Portfolio Dashboard</h1>
                <p className="text-muted-foreground">
                  Track your investment performance and manage your portfolio
                </p>
              </div>
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep('profile')}
                className="flex items-center gap-2"
              >
                <Shield size={16} />
                Edit Profile
              </Button>
            </div>
            
            <Tabs value={dashboardTab} onValueChange={setDashboardTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="performance" className="flex items-center gap-2">
                  <PieChart size={16} />
                  Performance
                </TabsTrigger>
                <TabsTrigger value="notifications" className="flex items-center gap-2">
                  <Bell size={16} />
                  Notifications
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-6">
                <PortfolioPerformance onOpenNotifications={() => setDashboardTab('notifications')} />
              </TabsContent>
              
              <TabsContent value="notifications" className="space-y-6">
                <NotificationSettings />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}

export default App