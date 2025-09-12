import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Bell, Envelope, DeviceMobile, Check, X, Clock, Send } from '@phosphor-icons/react'
import { NotificationService } from '@/lib/notificationService'
import { useNotificationScheduler } from '@/hooks/useNotificationScheduler'

interface NotificationSettings {
  email: {
    enabled: boolean
    address: string
    verified: boolean
  }
  sms: {
    enabled: boolean
    phone: string
    verified: boolean
  }
  frequency: 'daily' | 'weekly' | 'monthly'
  portfolioSummary: boolean
  performanceAlerts: boolean
  rebalanceAlerts: boolean
  marketAlerts: boolean
  lastSent?: string
}

const defaultSettings: NotificationSettings = {
  email: {
    enabled: false,
    address: '',
    verified: false
  },
  sms: {
    enabled: false,
    phone: '',
    verified: false
  },
  frequency: 'weekly',
  portfolioSummary: true,
  performanceAlerts: true,
  rebalanceAlerts: true,
  marketAlerts: false
}

export function NotificationSettings() {
  const [settings, setSettings] = useKV<NotificationSettings>('notification-settings', defaultSettings)
  const [tempEmail, setTempEmail] = useState('')
  const [tempPhone, setTempPhone] = useState('')
  const [verifying, setVerifying] = useState<'email' | 'sms' | null>(null)
  const [testingSummary, setTestingSummary] = useState(false)
  
  // Get notification scheduler hook
  const { triggerImmediateNotification, nextScheduledTime, isSchedulingEnabled } = useNotificationScheduler()

  useEffect(() => {
    setTempEmail(settings.email.address)
    setTempPhone(settings.sms.phone)
  }, [settings])

  const updateSettings = (updates: Partial<NotificationSettings>) => {
    setSettings(current => ({ ...current, ...updates }))
  }

  const updateEmailSettings = (updates: Partial<NotificationSettings['email']>) => {
    setSettings(current => ({
      ...current,
      email: { ...current.email, ...updates }
    }))
  }

  const updateSmsSettings = (updates: Partial<NotificationSettings['sms']>) => {
    setSettings(current => ({
      ...current,
      sms: { ...current.sms, ...updates }
    }))
  }

  const verifyEmail = async () => {
    if (!tempEmail) {
      toast.error('Please enter an email address')
      return
    }

    setVerifying('email')
    
    // Simulate email verification process
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    updateEmailSettings({ 
      address: tempEmail, 
      verified: true 
    })
    
    setVerifying(null)
    toast.success('Email verified successfully! You can now receive notifications.')
  }

  const verifySms = async () => {
    if (!tempPhone) {
      toast.error('Please enter a phone number')
      return
    }

    setVerifying('sms')
    
    // Simulate SMS verification process
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    updateSmsSettings({ 
      phone: tempPhone, 
      verified: true 
    })
    
    setVerifying(null)
    toast.success('Phone number verified successfully! You can now receive SMS notifications.')
  }

  const sendTestSummary = async () => {
    if (!settings.email.verified && !settings.sms.verified) {
      toast.error('Please verify at least one notification method first')
      return
    }

    setTestingSummary(true)

    try {
      // Mock portfolio data for testing
      const mockPortfolioData = {
        totalValue: 47250,
        totalGainLoss: 3250,
        gainLossPercent: 7.35,
        dayChange: 320,
        dayChangePercent: 0.68,
        holdings: [
          { symbol: 'VTI', name: 'Vanguard Total Stock Market', allocation: 40, performance: 1.2 },
          { symbol: 'VTIAX', name: 'Vanguard Total International', allocation: 30, performance: -0.5 },
          { symbol: 'BND', name: 'Vanguard Total Bond Market', allocation: 20, performance: 0.3 },
          { symbol: 'VNQ', name: 'Vanguard Real Estate', allocation: 10, performance: 2.1 }
        ]
      }

      const result = await NotificationService.sendNotification(settings, mockPortfolioData, 'summary')
      
      if (result.success) {
        updateSettings({ lastSent: new Date().toISOString() })
        toast.success(result.message)
      } else {
        toast.error(result.message)
      }
      
    } catch (error) {
      toast.error('Failed to send test summary')
    } finally {
      setTestingSummary(false)
    }
  }

  const getNextSendDate = () => {
    const now = new Date()
    const next = new Date()
    
    switch (settings.frequency) {
      case 'daily':
        next.setDate(now.getDate() + 1)
        next.setHours(9, 0, 0, 0)
        break
      case 'weekly':
        next.setDate(now.getDate() + (7 - now.getDay()))
        next.setHours(9, 0, 0, 0)
        break
      case 'monthly':
        next.setMonth(now.getMonth() + 1, 1)
        next.setHours(9, 0, 0, 0)
        break
    }
    
    return next.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      {/* Scheduler Status */}
      {isSchedulingEnabled && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-green-600 animate-pulse"></div>
              <div>
                <p className="font-medium text-green-900">Automatic notifications enabled</p>
                <p className="text-sm text-green-800">
                  Next {settings.frequency} summary: {nextScheduledTime.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell size={20} />
            Notification Preferences
          </CardTitle>
          <CardDescription>
            Configure how and when you receive portfolio updates and alerts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Email Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Envelope size={18} />
                <Label className="text-base font-medium">Email Notifications</Label>
              </div>
              <Switch
                checked={settings.email.enabled}
                onCheckedChange={(enabled) => updateEmailSettings({ enabled })}
                disabled={!settings.email.verified}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={tempEmail}
                  onChange={(e) => setTempEmail(e.target.value)}
                  disabled={settings.email.verified}
                />
              </div>
              <div className="flex items-center gap-2">
                {settings.email.verified ? (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Check size={14} />
                    Verified
                  </Badge>
                ) : (
                  <Button
                    onClick={verifyEmail}
                    disabled={verifying === 'email' || !tempEmail}
                    className="w-full"
                  >
                    {verifying === 'email' ? 'Verifying...' : 'Verify'}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* SMS Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DeviceMobile size={18} />
                <Label className="text-base font-medium">SMS Notifications</Label>
              </div>
              <Switch
                checked={settings.sms.enabled}
                onCheckedChange={(enabled) => updateSmsSettings({ enabled })}
                disabled={!settings.sms.verified}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2">
                <Input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={tempPhone}
                  onChange={(e) => setTempPhone(e.target.value)}
                  disabled={settings.sms.verified}
                />
              </div>
              <div className="flex items-center gap-2">
                {settings.sms.verified ? (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Check size={14} />
                    Verified
                  </Badge>
                ) : (
                  <Button
                    onClick={verifySms}
                    disabled={verifying === 'sms' || !tempPhone}
                    className="w-full"
                  >
                    {verifying === 'sms' ? 'Verifying...' : 'Verify'}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Frequency Settings */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Summary Frequency</Label>
            <Select 
              value={settings.frequency} 
              onValueChange={(value: 'daily' | 'weekly' | 'monthly') => 
                updateSettings({ frequency: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily (Every morning at 9 AM)</SelectItem>
                <SelectItem value="weekly">Weekly (Every Monday at 9 AM)</SelectItem>
                <SelectItem value="monthly">Monthly (First of each month at 9 AM)</SelectItem>
              </SelectContent>
            </Select>
            
            {(settings.email.verified || settings.sms.verified) && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock size={14} />
                Next summary: {getNextSendDate()}
              </div>
            )}
          </div>

          {/* Alert Types */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Alert Types</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">Portfolio Summary</Label>
                  <p className="text-xs text-muted-foreground">
                    Regular portfolio performance updates
                  </p>
                </div>
                <Switch
                  checked={settings.portfolioSummary}
                  onCheckedChange={(checked) => updateSettings({ portfolioSummary: checked })}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">Performance Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    Significant gains, losses, or milestones
                  </p>
                </div>
                <Switch
                  checked={settings.performanceAlerts}
                  onCheckedChange={(checked) => updateSettings({ performanceAlerts: checked })}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">Rebalancing Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    When your portfolio needs rebalancing
                  </p>
                </div>
                <Switch
                  checked={settings.rebalanceAlerts}
                  onCheckedChange={(checked) => updateSettings({ rebalanceAlerts: checked })}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">Market Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    Significant market events affecting your portfolio
                  </p>
                </div>
                <Switch
                  checked={settings.marketAlerts}
                  onCheckedChange={(checked) => updateSettings({ marketAlerts: checked })}
                />
              </div>
            </div>
          </div>

          {/* Test Summary */}
          {(settings.email.verified || settings.sms.verified) && (
            <div className="pt-4 border-t space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Test Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Send a sample portfolio summary to test your settings
                  </p>
                </div>
                <Button
                  onClick={sendTestSummary}
                  disabled={testingSummary}
                  variant="outline"
                >
                  {testingSummary ? 'Sending...' : 'Send Test Summary'}
                </Button>
              </div>
              
              {/* Manual Trigger */}
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Send Update Now</Label>
                  <p className="text-sm text-muted-foreground">
                    Trigger an immediate portfolio summary
                  </p>
                </div>
                <Button
                  onClick={triggerImmediateNotification}
                  disabled={!isSchedulingEnabled}
                  className="flex items-center gap-2"
                >
                  <Send size={14} />
                  Send Now
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Card */}
      {(settings.email.verified || settings.sms.verified) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Active Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Delivery Methods:</span>
                <div className="flex items-center gap-2">
                  {settings.email.enabled && settings.email.verified && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Envelope size={12} />
                      Email
                    </Badge>
                  )}
                  {settings.sms.enabled && settings.sms.verified && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <DeviceMobile size={12} />
                      SMS
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span>Frequency:</span>
                <Badge variant="outline">{settings.frequency}</Badge>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span>Active Alerts:</span>
                <span className="text-muted-foreground">
                  {[
                    settings.portfolioSummary && 'Portfolio Summary',
                    settings.performanceAlerts && 'Performance',
                    settings.rebalanceAlerts && 'Rebalancing',
                    settings.marketAlerts && 'Market'
                  ].filter(Boolean).join(', ') || 'None'}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span>Next summary:</span>
                <span className="text-muted-foreground">
                  {isSchedulingEnabled 
                    ? nextScheduledTime.toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short', 
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit'
                      })
                    : 'Not scheduled'
                  }
                </span>
              </div>
              
              {settings.lastSent && (
                <div className="flex items-center justify-between text-sm">
                  <span>Last Sent:</span>
                  <span className="text-muted-foreground">
                    {new Date(settings.lastSent).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}