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

interface PortfolioData {
  totalValue: number
  totalGainLoss: number
  gainLossPercent: number
  dayChange: number
  dayChangePercent: number
  holdings: Array<{
    symbol: string
    name: string
    allocation: number
    performance: number
  }>
}

export class NotificationService {
  static async generatePortfolioSummary(portfolioData: PortfolioData, frequency: string): Promise<string> {
    const prompt = spark.llmPrompt`
    Generate a professional portfolio performance summary for an investor. This will be sent via email/SMS as a ${frequency} update.

    Portfolio Data:
    - Total Value: $${portfolioData.totalValue.toLocaleString()}
    - Total Gain/Loss: $${portfolioData.totalGainLoss.toLocaleString()} (${portfolioData.gainLossPercent.toFixed(2)}%)
    - Daily Change: $${portfolioData.dayChange.toLocaleString()} (${portfolioData.dayChangePercent.toFixed(2)}%)
    
    Holdings Performance:
    ${portfolioData.holdings.map(h => `- ${h.symbol} (${h.name}): ${h.allocation}% allocation, ${h.performance >= 0 ? '+' : ''}${h.performance.toFixed(2)}% performance`).join('\n')}

    Requirements:
    1. Keep it concise but informative (email should be 200-300 words, SMS version much shorter)
    2. Include key metrics: total value, gain/loss, best/worst performers
    3. Provide brief market context if relevant
    4. End with a call-to-action to log in for detailed analysis
    5. Professional but encouraging tone
    6. Format for email (with subject line) and include a shorter SMS version

    Return in this JSON format:
    {
      "subject": "Your Portfolio Update - [Performance Summary]",
      "email": "Full email content with proper formatting and line breaks",
      "sms": "Short SMS version (under 160 characters)"
    }
    `

    try {
      const response = await spark.llm(prompt, 'gpt-4o', true)
      return response
    } catch (error) {
      console.error('Failed to generate portfolio summary:', error)
      return JSON.stringify({
        subject: "Portfolio Update",
        email: `Your portfolio is valued at $${portfolioData.totalValue.toLocaleString()} with a ${portfolioData.gainLossPercent >= 0 ? 'gain' : 'loss'} of ${Math.abs(portfolioData.gainLossPercent).toFixed(2)}%. Log in to view detailed performance.`,
        sms: `Portfolio: $${Math.round(portfolioData.totalValue/1000)}k, ${portfolioData.gainLossPercent >= 0 ? '+' : ''}${portfolioData.gainLossPercent.toFixed(1)}%. Check InvestAI for details.`
      })
    }
  }

  static async sendNotification(
    preferences: NotificationPreferences, 
    portfolioData: PortfolioData,
    type: 'summary' | 'alert' = 'summary'
  ): Promise<{ success: boolean; message: string }> {
    
    if (!preferences.email.verified && !preferences.sms.verified) {
      return { success: false, message: 'No verified notification methods available' }
    }

    try {
      let content: any
      
      if (type === 'summary') {
        const summaryResponse = await this.generatePortfolioSummary(portfolioData, preferences.portfolioSummary.frequency)
        content = JSON.parse(summaryResponse)
      }

      const results = []

      // Send Email
      if (preferences.email.enabled && preferences.email.verified) {
        const emailResult = await this.sendEmail(
          preferences.email.address,
          content.subject,
          content.email
        )
        results.push(emailResult)
      }

      // Send SMS
      if (preferences.sms.enabled && preferences.sms.verified) {
        const smsResult = await this.sendSMS(
          preferences.sms.phone,
          content.sms
        )
        results.push(smsResult)
      }

      const allSuccessful = results.every(r => r.success)
      const methods = []
      if (preferences.email.enabled && preferences.email.verified) methods.push('email')
      if (preferences.sms.enabled && preferences.sms.verified) methods.push('SMS')

      return {
        success: allSuccessful,
        message: allSuccessful 
          ? `Successfully sent to ${methods.join(' and ')}`
          : `Some notifications failed to send`
      }

    } catch (error) {
      console.error('Notification sending failed:', error)
      return { success: false, message: 'Failed to send notifications' }
    }
  }

  private static async sendEmail(address: string, subject: string, content: string): Promise<{ success: boolean; error?: string }> {
    // Simulate email sending
    console.log('Sending email to:', address)
    console.log('Subject:', subject)
    console.log('Content:', content)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // In a real implementation, this would integrate with email service like SendGrid, AWS SES, etc.
    return { success: true }
  }

  private static async sendSMS(phone: string, message: string): Promise<{ success: boolean; error?: string }> {
    // Simulate SMS sending
    console.log('Sending SMS to:', phone)
    console.log('Message:', message)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // In a real implementation, this would integrate with SMS service like Twilio, AWS SNS, etc.
    return { success: true }
  }

  static shouldSendScheduledUpdate(preferences: NotificationPreferences): boolean {
    if (!preferences.portfolioSummary.enabled) return false
    if (!preferences.lastSent) return true

    const lastSent = new Date(preferences.lastSent)
    const now = new Date()
    const diffHours = (now.getTime() - lastSent.getTime()) / (1000 * 60 * 60)

    switch (preferences.portfolioSummary.frequency) {
      case 'daily':
        return diffHours >= 24
      case 'weekly':
        return diffHours >= 168 // 7 days
      case 'monthly':
        return diffHours >= 720 // 30 days
      default:
        return false
    }
  }

  static getNextScheduledTime(preferences: NotificationPreferences): Date {
    const now = new Date()
    const next = new Date()

    switch (preferences.portfolioSummary.frequency) {
      case 'daily':
        next.setDate(now.getDate() + 1)
        next.setHours(9, 0, 0, 0)
        break
      case 'weekly':
        // Next Monday at 9 AM
        const daysUntilMonday = (7 - now.getDay() + 1) % 7 || 7
        next.setDate(now.getDate() + daysUntilMonday)
        next.setHours(9, 0, 0, 0)
        break
      case 'monthly':
        // First day of next month at 9 AM
        next.setMonth(now.getMonth() + 1, 1)
        next.setHours(9, 0, 0, 0)
        break
    }

    return next
  }
}