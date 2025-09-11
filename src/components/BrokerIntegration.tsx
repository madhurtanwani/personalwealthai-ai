import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Building, Shield, CheckCircle, ExternalLink, TrendUp, Info, ArrowRight } from '@phosphor-icons/react'

interface Portfolio {
  totalAmount: number
  investments: Array<{
    name: string
    type: string
    category: string
    allocation: number
    expectedReturn: string
    description: string
  }>
  allocation: any
  expectedReturn: string
  taxEfficiency: string
}

interface BrokerIntegrationProps {
  portfolio: Portfolio
  onComplete: () => void
}

interface Broker {
  id: string
  name: string
  logo: string
  features: string[]
  brokerage: string
  accountOpening: string
  minimumAmount: number
  rating: number
  pros: string[]
  integrationStatus: 'available' | 'coming_soon' | 'manual'
}

export function BrokerIntegration({ portfolio, onComplete }: BrokerIntegrationProps) {
  const [selectedBroker, setSelectedBroker] = useState<string>('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)

  const brokers: Broker[] = [
    {
      id: 'zerodha',
      name: 'Zerodha',
      logo: '🟢',
      features: ['Zero brokerage on equity delivery', 'Advanced trading platform', 'Coin for mutual funds'],
      brokerage: '₹20 per trade',
      accountOpening: 'Free',
      minimumAmount: 0,
      rating: 4.5,
      pros: ['Most popular', 'Low cost', 'Great for beginners'],
      integrationStatus: 'available'
    },
    {
      id: 'groww',
      name: 'Groww',
      logo: '💚',
      features: ['User-friendly interface', 'Direct mutual funds', 'IPO investments'],
      brokerage: '₹20 per trade',
      accountOpening: 'Free',
      minimumAmount: 0,
      rating: 4.3,
      pros: ['Simple UI', 'Good for MF', 'Fast onboarding'],
      integrationStatus: 'available'
    },
    {
      id: 'upstox',
      name: 'Upstox',
      logo: '🔵',
      features: ['Low brokerage', 'Advanced charting', 'Option strategies'],
      brokerage: '₹20 per trade',
      accountOpening: 'Free',
      minimumAmount: 0,
      rating: 4.1,
      pros: ['Low cost', 'Good technology', 'Pro features'],
      integrationStatus: 'coming_soon'
    },
    {
      id: 'angel_one',
      name: 'Angel One',
      logo: '🔴',
      features: ['Research reports', 'Advisory services', 'Wide product range'],
      brokerage: '₹20 per trade',
      accountOpening: 'Free',
      minimumAmount: 0,
      rating: 4.0,
      pros: ['Research support', 'Advisory', 'Established broker'],
      integrationStatus: 'manual'
    }
  ]

  const handleConnect = async () => {
    if (!selectedBroker || !agreedToTerms) return
    
    setIsConnecting(true)
    
    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsConnecting(false)
    onComplete()
  }

  const getIntegrationBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-100 text-green-800">Direct Integration</Badge>
      case 'coming_soon':
        return <Badge variant="secondary">Coming Soon</Badge>
      case 'manual':
        return <Badge variant="outline">Manual Process</Badge>
      default:
        return null
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Connect Your Broker</h2>
        <p className="text-muted-foreground">
          Choose your preferred broker to execute your investment portfolio
        </p>
      </div>

      {/* Portfolio Summary */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendUp size={20} className="text-primary" />
            Portfolio Ready for Investment
          </CardTitle>
          <CardDescription>
            Your personalized portfolio worth ₹{portfolio.totalAmount.toLocaleString('en-IN')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary/5 rounded-lg">
              <div className="text-2xl font-bold text-primary">{portfolio.investments.length}</div>
              <div className="text-sm text-muted-foreground">Securities</div>
            </div>
            <div className="text-center p-4 bg-primary/5 rounded-lg">
              <div className="text-2xl font-bold text-primary">{portfolio.expectedReturn}</div>
              <div className="text-sm text-muted-foreground">Expected Returns</div>
            </div>
            <div className="text-center p-4 bg-primary/5 rounded-lg">
              <div className="text-2xl font-bold text-primary">{portfolio.taxEfficiency}</div>
              <div className="text-sm text-muted-foreground">Tax Efficiency</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Broker Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building size={20} />
            Select Your Broker
          </CardTitle>
          <CardDescription>
            Choose from our integrated broker partners for seamless investment execution
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedBroker} onValueChange={setSelectedBroker}>
            <div className="grid md:grid-cols-2 gap-4">
              {brokers.map((broker) => (
                <div
                  key={broker.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedBroker === broker.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/30'
                  }`}
                  onClick={() => setSelectedBroker(broker.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value={broker.id} id={broker.id} />
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{broker.logo}</span>
                        <div>
                          <h3 className="font-semibold">{broker.name}</h3>
                          <div className="flex items-center gap-1">
                            <span className="text-sm text-muted-foreground">Rating:</span>
                            <span className="text-sm font-medium">{broker.rating}/5</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {getIntegrationBadge(broker.integrationStatus)}
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Brokerage: </span>
                        <span className="font-medium">{broker.brokerage}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Account: </span>
                        <span className="font-medium">{broker.accountOpening}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-1">Key Features</h4>
                      <div className="flex flex-wrap gap-1">
                        {broker.features.map((feature, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-1">Why Choose {broker.name}</h4>
                      <ul className="space-y-1">
                        {broker.pros.map((pro, index) => (
                          <li key={index} className="text-xs text-muted-foreground flex items-center gap-1">
                            <CheckCircle size={12} className="text-green-600" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {broker.integrationStatus === 'manual' && (
                      <Alert>
                        <Info size={16} />
                        <AlertDescription className="text-xs">
                          Manual setup required. We'll provide step-by-step instructions after selection.
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {selectedBroker && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield size={20} />
              Security & Terms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Shield size={16} />
              <AlertDescription>
                Your financial data is encrypted and secure. We use bank-grade security protocols 
                and never store your broker login credentials.
              </AlertDescription>
            </Alert>

            <div className="space-y-3 text-sm">
              <h4 className="font-medium">What happens next:</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>You'll be redirected to {brokers.find(b => b.id === selectedBroker)?.name} for secure authentication</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>We'll review your portfolio allocation and execute trades</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>You'll receive confirmation and tracking details</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Ongoing monitoring and rebalancing recommendations</span>
                </li>
              </ul>
            </div>

            <Separator />

            <div className="flex items-start gap-2">
              <Checkbox 
                id="terms" 
                checked={agreedToTerms}
                onCheckedChange={setAgreedToTerms}
              />
              <Label htmlFor="terms" className="text-sm leading-relaxed">
                I agree to the{' '}
                <a href="#" className="text-primary hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                . I understand that investments are subject to market risks and authorize 
                InvestAI to execute trades on my behalf through my selected broker.
              </Label>
            </div>
          </CardContent>
        </Card>
      )}

      {selectedBroker && (
        <div className="flex justify-center pt-6">
          <Button 
            size="lg" 
            onClick={handleConnect}
            disabled={!agreedToTerms || isConnecting}
            className="px-8"
          >
            {isConnecting ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                Connecting to {brokers.find(b => b.id === selectedBroker)?.name}...
              </>
            ) : (
              <>
                Connect & Invest
                <ExternalLink size={16} className="ml-2" />
              </>
            )}
          </Button>
        </div>
      )}

      {!selectedBroker && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Select a broker to continue with your investment</p>
        </div>
      )}
    </div>
  )
}