import { useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { NotificationService } from '@/lib/notificationService'
import { toast } from 'sonner'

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

/**
 * Background hook that monitors for scheduled notifications
 * Runs every 30 minutes to check if it's time to send updates
 */
export function useNotificationScheduler() {
  const [notificationSettings, setNotificationSettings] = useKV<NotificationSettings>('notification-settings', {
    email: { enabled: false, address: '', verified: false },
    sms: { enabled: false, phone: '', verified: false },
    frequency: 'weekly',
    portfolioSummary: true,
    performanceAlerts: true,
    rebalanceAlerts: true,
    marketAlerts: false
  })
  
  const [portfolioData] = useKV<any>('portfolio-performance', null)

  useEffect(() => {
    // Check for scheduled notifications every 30 minutes
    const checkInterval = setInterval(async () => {
      try {
        await checkAndSendScheduledNotifications()
      } catch (error) {
        console.error('Scheduled notification check failed:', error)
      }
    }, 30 * 60 * 1000) // 30 minutes

    // Also check once when the component mounts
    checkAndSendScheduledNotifications()

    return () => clearInterval(checkInterval)
  }, [notificationSettings, portfolioData])

  const checkAndSendScheduledNotifications = async () => {
    // Only proceed if we have portfolio data and notification settings
    if (!portfolioData || !notificationSettings.portfolioSummary) {
      return
    }

    // Check if any notification method is enabled and verified
    const hasNotificationMethods = (
      (notificationSettings.email.enabled && notificationSettings.email.verified) ||
      (notificationSettings.sms.enabled && notificationSettings.sms.verified)
    )

    if (!hasNotificationMethods) {
      return
    }

    // Check if it's time to send an update
    const shouldSend = NotificationService.shouldSendScheduledUpdate(notificationSettings)
    
    if (!shouldSend) {
      return
    }

    // Generate mock portfolio data for the notification
    const mockPortfolioData = {
      totalValue: portfolioData.totalValue || 47250,
      totalGainLoss: portfolioData.totalGainLoss || 3250,
      gainLossPercent: portfolioData.gainLossPercent || 7.35,
      dayChange: portfolioData.dayChange || 320,
      dayChangePercent: portfolioData.dayChangePercent || 0.68,
      holdings: [
        { symbol: 'VTI', name: 'Vanguard Total Stock Market', allocation: 40, performance: 1.2 },
        { symbol: 'VTIAX', name: 'Vanguard Total International', allocation: 30, performance: -0.5 },
        { symbol: 'BND', name: 'Vanguard Total Bond Market', allocation: 20, performance: 0.3 },
        { symbol: 'VNQ', name: 'Vanguard Real Estate', allocation: 10, performance: 2.1 }
      ]
    }

    try {
      console.log('Sending scheduled portfolio update...')
      
      const result = await NotificationService.sendNotification(
        notificationSettings, 
        mockPortfolioData, 
        'summary'
      )

      if (result.success) {
        // Update last sent timestamp
        setNotificationSettings(current => ({
          ...current,
          lastSent: new Date().toISOString()
        }))

        // Show success notification (only if user is actively using the app)
        if (document.hasFocus()) {
          toast.success(`Portfolio summary sent via ${getEnabledMethods()}`)
        }

        console.log('Scheduled notification sent successfully')
      } else {
        console.error('Failed to send scheduled notification:', result.message)
      }
    } catch (error) {
      console.error('Error sending scheduled notification:', error)
    }
  }

  const getEnabledMethods = () => {
    const methods = []
    if (notificationSettings.email.enabled && notificationSettings.email.verified) {
      methods.push('email')
    }
    if (notificationSettings.sms.enabled && notificationSettings.sms.verified) {
      methods.push('SMS')
    }
    return methods.join(' and ')
  }

  // Manual trigger for testing
  const triggerImmediateNotification = async () => {
    if (!portfolioData) {
      toast.error('No portfolio data available')
      return
    }

    try {
      const mockPortfolioData = {
        totalValue: portfolioData.totalValue || 47250,
        totalGainLoss: portfolioData.totalGainLoss || 3250,
        gainLossPercent: portfolioData.gainLossPercent || 7.35,
        dayChange: portfolioData.dayChange || 320,
        dayChangePercent: portfolioData.dayChangePercent || 0.68,
        holdings: [
          { symbol: 'VTI', name: 'Vanguard Total Stock Market', allocation: 40, performance: 1.2 },
          { symbol: 'VTIAX', name: 'Vanguard Total International', allocation: 30, performance: -0.5 },
          { symbol: 'BND', name: 'Vanguard Total Bond Market', allocation: 20, performance: 0.3 },
          { symbol: 'VNQ', name: 'Vanguard Real Estate', allocation: 10, performance: 2.1 }
        ]
      }

      const result = await NotificationService.sendNotification(
        notificationSettings, 
        mockPortfolioData, 
        'summary'
      )

      if (result.success) {
        setNotificationSettings(current => ({
          ...current,
          lastSent: new Date().toISOString()
        }))
        toast.success(result.message)
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      toast.error('Failed to send notification')
    }
  }

  return {
    triggerImmediateNotification,
    nextScheduledTime: NotificationService.getNextScheduledTime(notificationSettings),
    isSchedulingEnabled: notificationSettings.portfolioSummary && (
      (notificationSettings.email.enabled && notificationSettings.email.verified) ||
      (notificationSettings.sms.enabled && notificationSettings.sms.verified)
    )
  }
}