import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Bell, TrendUp, TrendDown, X, AlertTriangle, Settings } from '@phosphor-icons/react'

interface PerformanceAlert {
  id: string
  type: 'gain' | 'loss' | 'volatility' | 'rebalance'
  title: string
  message: string
  severity: 'low' | 'medium' | 'high'
  timestamp: string
  dismissed: boolean
}

interface NotificationSettings {
  email: { enabled: boolean; verified: boolean }
  sms: { enabled: boolean; verified: boolean }
  performanceAlerts: boolean
}

interface PerformanceAlertsProps {
  onOpenSettings?: () => void
}

export function PerformanceAlerts({ onOpenSettings }: PerformanceAlertsProps) {
  const [alerts, setAlerts] = useKV<PerformanceAlert[]>('portfolio-alerts', [])
  const [notificationSettings] = useKV<NotificationSettings>('notification-settings', {
    email: { enabled: false, verified: false },
    sms: { enabled: false, verified: false },
    performanceAlerts: true
  })
  const [showAlerts, setShowAlerts] = useState(true)

  // Generate sample alerts when component mounts
  useEffect(() => {
    if (alerts.length === 0) {
      const sampleAlerts: PerformanceAlert[] = [
        {
          id: '1',
          type: 'gain',
          title: 'Portfolio Milestone',
          message: 'Your portfolio has gained 10% since inception. Great progress!',
          severity: 'low',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          dismissed: false
        },
        {
          id: '2',
          type: 'rebalance',
          title: 'Rebalancing Recommended',
          message: 'Your stock allocation has grown to 45%. Consider rebalancing to maintain your target allocation.',
          severity: 'medium',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          dismissed: false
        },
        {
          id: '3',
          type: 'volatility',
          title: 'Market Volatility Alert',
          message: 'International markets are experiencing increased volatility. Your VTIAX position may see temporary fluctuations.',
          severity: 'medium',
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          dismissed: false
        }
      ]
      setAlerts(sampleAlerts)
    }
  }, [])

  const activeAlerts = alerts.filter(alert => !alert.dismissed)
  
  // Check if user has notification methods set up
  const hasNotificationMethods = (notificationSettings.email.enabled && notificationSettings.email.verified) || 
                                 (notificationSettings.sms.enabled && notificationSettings.sms.verified)

  const dismissAlert = (alertId: string) => {
    setAlerts(current => 
      current.map(alert => 
        alert.id === alertId ? { ...alert, dismissed: true } : alert
      )
    )
  }

  const dismissAllAlerts = () => {
    setAlerts(current => 
      current.map(alert => ({ ...alert, dismissed: true }))
    )
  }

  const getAlertIcon = (type: PerformanceAlert['type']) => {
    switch (type) {
      case 'gain':
        return <TrendUp size={16} className="text-green-600" />
      case 'loss':
        return <TrendDown size={16} className="text-red-600" />
      case 'volatility':
        return <AlertTriangle size={16} className="text-amber-600" />
      case 'rebalance':
        return <Bell size={16} className="text-blue-600" />
      default:
        return <Bell size={16} />
    }
  }

  const getSeverityColor = (severity: PerformanceAlert['severity']) => {
    switch (severity) {
      case 'high':
        return 'destructive'
      case 'medium':
        return 'secondary'
      case 'low':
        return 'outline'
      default:
        return 'outline'
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      return 'Just now'
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d ago`
    }
  }

  return (
    <div className="space-y-4">
      {/* Notification Setup Banner */}
      {!hasNotificationMethods && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Bell size={20} className="text-amber-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-amber-900 mb-1">
                  Enable Notifications
                </h4>
                <p className="text-sm text-amber-800 mb-3">
                  Get portfolio alerts delivered to your email or phone. Never miss important 
                  performance updates or rebalancing opportunities.
                </p>
                <Button 
                  size="sm" 
                  onClick={onOpenSettings}
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                >
                  <Settings size={14} className="mr-1" />
                  Set Up Notifications
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Alerts */}
      {showAlerts && activeAlerts.length > 0 && (
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bell size={18} className="text-primary" />
                <h3 className="font-semibold">Portfolio Alerts</h3>
                <Badge variant="secondary">{activeAlerts.length}</Badge>
                {hasNotificationMethods && notificationSettings.performanceAlerts && (
                  <Badge variant="outline" className="text-xs">
                    Auto-delivered
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={dismissAllAlerts}
                  className="text-xs"
                >
                  Dismiss All
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowAlerts(false)}
                >
                  <X size={16} />
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {activeAlerts.slice(0, 3).map((alert) => (
                <div 
                  key={alert.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <Badge 
                        variant={getSeverityColor(alert.severity)} 
                        className="text-xs"
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {alert.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {formatTime(alert.timestamp)}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => dismissAlert(alert.id)}
                        className="text-xs h-6 px-2"
                      >
                        Dismiss
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              
              {activeAlerts.length > 3 && (
                <div className="text-center">
                  <Button variant="outline" size="sm" className="text-xs">
                    View {activeAlerts.length - 3} more alerts
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}