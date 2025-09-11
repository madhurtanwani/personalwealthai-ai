import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, ExternalLink, TrendUp, Shield, Clock, ArrowRight } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface BrokerIntegrationProps {
  portfolio: any
  onComplete: () => void
}

const brokers = [
  {
    id: 'zerodha',
    name: 'Zerodha',
    logo: '🐂',
    fees: '₹20 per order',
    features: ['Free equity delivery', 'Advanced charts', 'API access'],
    rating: 4.8,
    processing: 'Instant',
    recommended: true
  },
  {
    id: 'groww',
    name: 'Groww',
    logo: '🌱',
    fees: '₹20 per order',
    features: ['Zero AMC on MF', 'Simple interface', 'Goal tracking'],
    rating: 4.6,
    processing: '2-3 mins',
    recommended: false
  },
  {
    id: 'upstox',
    name: 'Upstox',
    logo: '⚡',
    fees: '₹20 per order',
    features: ['Low brokerage', 'Pro platform', 'Research reports'],
    rating: 4.4,
    processing: '1-2 mins',
    recommended: false
  }
]

export function BrokerIntegration({ portfolio, onComplete }: BrokerIntegrationProps) {
  const [selectedBroker, setSelectedBroker] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [isConnected, setIsConnected] = useState(false)

  const handleConnect = async (brokerId: string) => {
    setIsConnecting(true)
    setSelectedBroker(brokerId)
    
    // Simulate broker connection
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsConnected(true)
    setIsConnecting(false)
    toast.success('Successfully connected to broker!')
  }

  const handleInvest = async () => {
    setIsConnecting(true)
    
    // Simulate investment execution
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    toast.success('Investment orders placed successfully!')
    setIsConnecting(false)
    onComplete()
  }

  if (isConnected && selectedBroker) {
    const broker = brokers.find(b => b.id === selectedBroker)
    
    return (
      <div className="space-y-6">
        <div className="text-center">
          <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Connected to {broker?.name}</h2>
          <p className="text-muted-foreground">
            Your portfolio is ready to be invested. Review the orders before proceeding.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendUp size={20} />
              Investment Orders Summary
            </CardTitle>
            <CardDescription>
              The following orders will be placed with {broker?.name}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {portfolio?.allocations?.map((allocation: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">{allocation.name}</h4>
                  <p className="text-sm text-muted-foreground">{allocation.type}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹{allocation.amount?.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">{allocation.percentage}%</p>
                </div>
              </div>
            ))}
            
            <Separator />
            
            <div className="flex items-center justify-between font-semibold">
              <span>Total Investment</span>
              <span>₹{portfolio?.totalAmount?.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            Your investment will be executed at current market prices. Orders may be partially filled based on market conditions.
          </AlertDescription>
        </Alert>

        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={() => setIsConnected(false)}>
            Change Broker
          </Button>
          <Button 
            onClick={handleInvest}
            disabled={isConnecting}
            className="min-w-32"
          >
            {isConnecting ? (
              <>
                <Clock className="mr-2 h-4 w-4 animate-spin" />
                Investing...
              </>
            ) : (
              <>
                Invest Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Choose Your Broker</h2>
        <p className="text-muted-foreground">
          Connect with a trusted broker to start investing in your recommended portfolio
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {brokers.map((broker) => (
          <Card 
            key={broker.id}
            className={`relative cursor-pointer transition-all hover:shadow-md ${
              broker.recommended ? 'ring-2 ring-primary' : ''
            }`}
          >
            {broker.recommended && (
              <Badge className="absolute -top-2 left-4 bg-primary text-primary-foreground">
                Recommended
              </Badge>
            )}
            
            <CardHeader className="text-center pb-4">
              <div className="text-4xl mb-2">{broker.logo}</div>
              <CardTitle className="text-lg">{broker.name}</CardTitle>
              <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                <span>⭐ {broker.rating}</span>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="font-medium text-primary">{broker.fees}</p>
                <p className="text-sm text-muted-foreground">Brokerage</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium">Key Features:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {broker.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle size={12} className="text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Setup time:</span>
                <span className="font-medium">{broker.processing}</span>
              </div>
              
              <Button 
                className="w-full" 
                variant={broker.recommended ? "default" : "outline"}
                onClick={() => handleConnect(broker.id)}
                disabled={isConnecting && selectedBroker === broker.id}
              >
                {isConnecting && selectedBroker === broker.id ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    Connect to {broker.name}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          All broker connections are secure and encrypted. We never store your trading credentials.
        </AlertDescription>
      </Alert>
    </div>
  )
}