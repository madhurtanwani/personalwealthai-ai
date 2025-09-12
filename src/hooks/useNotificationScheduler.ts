import { useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { NotificationService } from '@/lib/notificationService'
import { toast } from 'sonner'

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

/**
 * Background hook that monitors for scheduled notifications
 * Runs every 30 minutes to check if it's time to send updates
 */
export function useNotificationScheduler() {
  const [notificationPreferences, setNotificationPreferences] = useKV<NotificationPreferences>('notification-preferences', {
    email: { enabled: false, address: '', verified: false },
    sms: { enabled: false, phone: '', verified: false },
    portfolioSummary: {
      enabled: true,
      frequency: 'weekly'
    },
    performanceAlerts: true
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
  }, [notificationPreferences, portfolioData])

  const checkAndSendScheduledNotifications = async () => {
    // Only proceed if we have portfolio data and portfolio summary is enabled
    if (!portfolioData || !notificationPreferences.portfolioSummary.enabled) {
      return
    }

    // Check if any notification method is enabled and verified
    const hasNotificationMethods = (
      (notificationPreferences.email.enabled && notificationPreferences.email.verified) ||
      (notificationPreferences.sms.enabled && notificationPreferences.sms.verified)
    )

    if (!hasNotificationMethods) {
      return
    }

    // Check if it's time to send an update
    const shouldSend = NotificationService.shouldSendScheduledUpdate(notificationPreferences)
    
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
        notificationPreferences, 
        mockPortfolioData, 
        'summary'
      )

      if (result.success) {
        // Update last sent timestamp
        setNotificationPreferences(current => ({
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
    if (notificationPreferences.email.enabled && notificationPreferences.email.verified) {
      methods.push('email')
    }
    if (notificationPreferences.sms.enabled && notificationPreferences.sms.verified) {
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
        notificationPreferences, 
        mockPortfolioData, 
        'summary'
      )

      if (result.success) {
        setNotificationPreferences(current => ({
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
    nextScheduledTime: NotificationService.getNextScheduledTime(notificationPreferences),
    isSchedulingEnabled: notificationPreferences.portfolioSummary.enabled && (
      (notificationPreferences.email.enabled && notificationPreferences.email.verified) ||
      (notificationPreferences.sms.enabled && notificationPreferences.sms.verified)
    )
  }
}