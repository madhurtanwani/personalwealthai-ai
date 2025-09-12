import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card', CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { Bell, Envelope, DeviceMobile, Check, Clock } from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'

interface NotificationSettings {
  email: {
    address: string
    enabled: boolean
    verified: boolean
  }
  sms: {
    phone: string
    enabled: boolean
    verified: boolean
  }
  frequency: 'daily' | 'weekly' | 'monthly'
  portfolioSummary: boolean
  performanceAlerts: boolean
  rebalanceAlerts: boolean
  marketAlerts: boolean
  lastSent?: string
}

export function NotificationSettings() {
  const [settings, setSettings] = useKV<NotificationSettings>('notification-settings', {
    email: {
      address: '',
      enabled: false,
      verified: false
    },
    sms: {
      phone: '',
      enabled: false,
      verified: false
    },
    frequency: 'weekly',
    portfolioSummary: true,
    performanceAlerts: true,
    rebalanceAlerts: true,
    marketAlerts: false
  })

  const [tempEmail, setTempEmail] = useState('')
  const [tempPhone, setTempPhone] = useState('')
  const [verifying, setVerifying] = useState<'email' | 'sms' | null>(null)
  const [testingSummary, setTestingSummary] = useState(false)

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
    toast.success('Email verified successfully! You can now receive email notifications.')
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

    // Generate test portfolio summary using AI
    const prompt = spark.llmPrompt`Generate a realistic portfolio performance summary email for testing purposes. Include:
    - Current portfolio value: $47,250
    - Daily change: +$320 (+0.68%)
    - Weekly performance: +2.1%
    - Best performing asset: VTSAX (+1.2%)
    - Worst performing asset: VTIAX (-0.5%)
    - Asset allocation status
    - Any recommendations
    
    Format as a clean, professional email that would be sent to an investor. Make it encouraging but realistic.`

    try {
      const summary = await spark.llm(prompt)
      
      // Simulate sending the notification
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const methods = []
      if (settings.email.enabled && settings.email.verified) methods.push('email')
      if (settings.sms.enabled && settings.sms.verified) methods.push('SMS')
      
      updateSettings({ lastSent: new Date().toISOString() })
      toast.success(`Test portfolio summary sent via ${methods.join(' and ')}!`)
      
      // Show preview of the generated summary
      console.log('Generated Summary:', summary)
      
    } catch (error) {
      toast.error('Failed to generate test summary')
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
            <div className="pt-4 border-t">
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
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}