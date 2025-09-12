import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Bell, Envelope, DeviceMobile, Check, Clock, TestTube, TrendUp, Info } from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'

interface NotificationPreferences {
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
  portfolioSummary: {
    enabled: boolean
    frequency: 'daily' | 'weekly' | 'monthly'
  }
  performanceAlerts: boolean
  lastSent?: string
}

export function NotificationSettings() {
  const [preferences, setPreferences] = useKV<NotificationPreferences>('notification-preferences', {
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
    portfolioSummary: {
      enabled: true,
      frequency: 'weekly'
    },
    performanceAlerts: true
  })

  const [tempEmail, setTempEmail] = useState('')
  const [tempPhone, setTempPhone] = useState('')
  const [verifying, setVerifying] = useState<'email' | 'sms' | null>(null)
  const [sendingTest, setSendingTest] = useState(false)
  const [testSummary, setTestSummary] = useState('')

  useEffect(() => {
    setTempEmail(preferences.email.address)
    setTempPhone(preferences.sms.phone)
  }, [preferences])

  const updatePreferences = (updates: Partial<NotificationPreferences>) => {
    setPreferences(current => ({ ...current, ...updates }))
  }

  const updateEmailSettings = (updates: Partial<NotificationPreferences['email']>) => {
    setPreferences(current => ({
      ...current,
      email: { ...current.email, ...updates }
    }))
  }

  const updateSmsSettings = (updates: Partial<NotificationPreferences['sms']>) => {
    setPreferences(current => ({
      ...current,
      sms: { ...current.sms, ...updates }
    }))
  }

  const updateSummarySettings = (updates: Partial<NotificationPreferences['portfolioSummary']>) => {
    setPreferences(current => ({
      ...current,
      portfolioSummary: { ...current.portfolioSummary, ...updates }
    }))
  }

  const verifyEmail = async () => {
    if (!tempEmail) {
      toast.error('Please enter a valid email address')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(tempEmail)) {
      toast.error('Please enter a valid email address')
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
    toast.success('Email verified! You can now receive portfolio alerts via email.')
  }

  const verifySms = async () => {
    if (!tempPhone) {
      toast.error('Please enter a valid phone number')
      return
    }

    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/
    if (!phoneRegex.test(tempPhone)) {
      toast.error('Please enter a valid phone number')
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
    toast.success('Phone verified! You can now receive portfolio alerts via SMS.')
  }

  const generateTestSummary = async () => {
    if (!preferences.email.verified && !preferences.sms.verified) {
      toast.error('Please verify at least one notification method first')
      return
    }

    setSendingTest(true)

    try {
      const prompt = spark.llmPrompt`Generate a realistic portfolio performance summary for an investment app notification. Include:

Portfolio Details:
- Current value: $47,250
- Daily change: +$320 (+0.68%)
- Weekly performance: +2.1%
- Monthly performance: +5.8%

Holdings Performance:
- VTSAX (Total Stock Market): +1.2% (best performer)
- VTIAX (International Stock): -0.5% (needs attention)
- VBTLX (Total Bond Market): +0.3%
- VXUS (International Developed): +0.8%

Key Insights:
- Portfolio is well-diversified
- International markets underperforming
- Bond allocation providing stability
- Overall trending positive

Format this as a concise, professional notification that would be sent via email or SMS. Make it encouraging but informative. Include a brief recommendation.`

      const summary = await spark.llm(prompt)
      setTestSummary(summary)
      
      // Simulate sending the notification
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const methods = []
      if (preferences.email.enabled && preferences.email.verified) methods.push('email')
      if (preferences.sms.enabled && preferences.sms.verified) methods.push('SMS')
      
      updatePreferences({ lastSent: new Date().toISOString() })
      toast.success(`Test portfolio summary generated and ready to send via ${methods.join(' and ')}!`)
      
    } catch (error) {
      toast.error('Failed to generate test summary. Please try again.')
      console.error('Error generating summary:', error)
    } finally {
      setSendingTest(false)
    }
  }

  const getNextSummaryDate = () => {
    if (!preferences.portfolioSummary.enabled) return null
    
    const now = new Date()
    const next = new Date()
    
    switch (preferences.portfolioSummary.frequency) {
      case 'daily':
        next.setDate(now.getDate() + 1)
        next.setHours(9, 0, 0, 0)
        break
      case 'weekly':
        const daysUntilMonday = (7 - now.getDay() + 1) % 7 || 7
        next.setDate(now.getDate() + daysUntilMonday)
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
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
  }

  const isNotificationSetup = (preferences.email.verified && preferences.email.enabled) || 
                             (preferences.sms.verified && preferences.sms.enabled)

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <Info size={20} className="text-accent mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-medium text-sm">Performance Alert System</h3>
          <p className="text-sm text-muted-foreground">
            Get personalized portfolio summaries delivered to your inbox or phone. Stay informed about your investments without constantly checking your dashboard.
          </p>
        </div>
      </div>

      {/* Email Setup */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Envelope size={20} />
            Email Notifications
          </CardTitle>
          <CardDescription>
            Receive detailed portfolio summaries and performance insights via email
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={tempEmail}
                onChange={(e) => setTempEmail(e.target.value)}
                disabled={preferences.email.verified}
              />
            </div>
            <div className="flex items-center gap-2">
              {preferences.email.verified ? (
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
                  {verifying === 'email' ? 'Verifying...' : 'Verify Email'}
                </Button>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Enable Email Alerts</Label>
            <Switch
              checked={preferences.email.enabled}
              onCheckedChange={(enabled) => updateEmailSettings({ enabled })}
              disabled={!preferences.email.verified}
            />
          </div>
        </CardContent>
      </Card>

      {/* SMS Setup */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DeviceMobile size={20} />
            SMS Notifications
          </CardTitle>
          <CardDescription>
            Get concise portfolio updates sent directly to your phone
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <Input
                type="tel"
                placeholder="Enter your phone number (e.g., +1-555-123-4567)"
                value={tempPhone}
                onChange={(e) => setTempPhone(e.target.value)}
                disabled={preferences.sms.verified}
              />
            </div>
            <div className="flex items-center gap-2">
              {preferences.sms.verified ? (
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
                  {verifying === 'sms' ? 'Verifying...' : 'Verify Phone'}
                </Button>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Enable SMS Alerts</Label>
            <Switch
              checked={preferences.sms.enabled}
              onCheckedChange={(enabled) => updateSmsSettings({ enabled })}
              disabled={!preferences.sms.verified}
            />
          </div>
        </CardContent>
      </Card>

      {/* Portfolio Summary Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendUp size={20} />
            Portfolio Summary Schedule
          </CardTitle>
          <CardDescription>
            Choose how often you want to receive portfolio performance summaries
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Enable Portfolio Summaries</Label>
            <Switch
              checked={preferences.portfolioSummary.enabled}
              onCheckedChange={(enabled) => updateSummarySettings({ enabled })}
              disabled={!isNotificationSetup}
            />
          </div>

          {preferences.portfolioSummary.enabled && (
            <>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Summary Frequency</Label>
                <Select 
                  value={preferences.portfolioSummary.frequency}
                  onValueChange={(value: 'daily' | 'weekly' | 'monthly') => 
                    updateSummarySettings({ frequency: value })
                  }
                  disabled={!isNotificationSetup}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily - Every morning at 9:00 AM</SelectItem>
                    <SelectItem value="weekly">Weekly - Every Monday at 9:00 AM</SelectItem>
                    <SelectItem value="monthly">Monthly - First day of each month at 9:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {getNextSummaryDate() && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                  <Clock size={14} />
                  <span>Next summary scheduled for: {getNextSummaryDate()}</span>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Performance Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell size={20} />
            Performance Alerts
          </CardTitle>
          <CardDescription>
            Get notified about significant portfolio changes and milestones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Enable Performance Alerts</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Receive alerts for major gains, losses, or portfolio milestones
              </p>
            </div>
            <Switch
              checked={preferences.performanceAlerts}
              onCheckedChange={(checked) => updatePreferences({ performanceAlerts: checked })}
              disabled={!isNotificationSetup}
            />
          </div>
        </CardContent>
      </Card>

      {/* Test Summary */}
      {isNotificationSetup && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TestTube size={20} />
              Test Your Settings
            </CardTitle>
            <CardDescription>
              Generate and preview a sample portfolio summary to test your notification settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={generateTestSummary}
              disabled={sendingTest}
              className="w-full"
            >
              {sendingTest ? 'Generating Test Summary...' : 'Generate Test Summary'}
            </Button>
            
            {testSummary && (
              <div className="space-y-2">
                <Label className="text-sm font-medium">Generated Summary Preview:</Label>
                <Textarea
                  value={testSummary}
                  readOnly
                  className="min-h-[200px] text-sm"
                  placeholder="Your test summary will appear here..."
                />
                <p className="text-xs text-muted-foreground">
                  This is what would be sent to your {preferences.email.enabled && preferences.email.verified ? 'email' : ''}{preferences.email.enabled && preferences.email.verified && preferences.sms.enabled && preferences.sms.verified ? ' and ' : ''}{preferences.sms.enabled && preferences.sms.verified ? 'phone' : ''}.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {!isNotificationSetup && (
        <div className="text-center p-6 bg-muted/50 rounded-lg">
          <Bell size={32} className="mx-auto text-muted-foreground mb-3" />
          <h3 className="font-medium mb-1">Setup Required</h3>
          <p className="text-sm text-muted-foreground">
            Verify at least one notification method above to enable portfolio alerts
          </p>
        </div>
      )}
    </div>
  )
}