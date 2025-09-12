import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { User, CurrencyInr, Shield, Target, TrendUp, Clock } from '@phosphor-icons/react'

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

interface FinancialProfileProps {
  initialData: UserProfile | null
  onComplete: (profile: UserProfile) => void
}

export function FinancialProfile({ initialData, onComplete }: FinancialProfileProps) {
  const [profile, setProfile] = useState<UserProfile>(initialData || {
    age: 30,
    income: '',
    riskTolerance: '',
    investmentGoals: [],
    experience: '',
    taxBracket: '',
    investmentHorizon: '',
    additionalInfo: ''
  })

  const [currentSection, setCurrentSection] = useState(0)

  const riskLevels = [
    { value: 'conservative', label: 'Conservative', description: 'Prefer stable, low-risk investments', color: 'bg-green-100 text-green-800' },
    { value: 'moderate', label: 'Moderate', description: 'Balanced approach with some risk tolerance', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'aggressive', label: 'Aggressive', description: 'Comfortable with high-risk, high-reward investments', color: 'bg-red-100 text-red-800' }
  ]

  const investmentGoals = [
    { value: 'wealth-building', label: 'Wealth Building', icon: TrendUp },
    { value: 'retirement', label: 'Retirement Planning', icon: Clock },
    { value: 'tax-saving', label: 'Tax Saving', icon: Shield },
    { value: 'child-education', label: 'Child Education', icon: Target },
    { value: 'house-purchase', label: 'House Purchase', icon: CurrencyInr  },
    { value: 'emergency-fund', label: 'Emergency Fund', icon: User }
  ]

  const sections = [
    {
      title: 'Basic Information',
      icon: User,
      description: 'Tell us about yourself and your financial situation'
    },
    {
      title: 'Risk Assessment',
      icon: Shield,
      description: 'Help us understand your risk tolerance'
    },
    {
      title: 'Investment Goals',
      icon: Target,
      description: 'What are you looking to achieve?'
    },
    {
      title: 'Experience & Timeline',
      icon: Clock,
      description: 'Your investment experience and timeline'
    }
  ]

  const handleGoalToggle = (goal: string) => {
    setProfile(prev => ({
      ...prev,
      investmentGoals: prev.investmentGoals.includes(goal)
        ? prev.investmentGoals.filter(g => g !== goal)
        : [...prev.investmentGoals, goal]
    }))
  }

  const isCurrentSectionValid = () => {
    switch (currentSection) {
      case 0:
        return profile.age > 0 && profile.income && profile.taxBracket
      case 1:
        return profile.riskTolerance
      case 2:
        return profile.investmentGoals.length > 0
      case 3:
        return profile.experience && profile.investmentHorizon
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1)
    } else {
      onComplete(profile)
    }
  }

  const handleBack = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Financial Profile Assessment</h2>
        <p className="text-muted-foreground">
          Help us understand your financial situation to create a personalized investment strategy
        </p>
      </div>

      {/* Section Navigation */}
      <div className="grid grid-cols-4 gap-2 mb-8">
        {sections.map((section, index) => {
          const Icon = section.icon
          const isActive = index === currentSection
          const isCompleted = index < currentSection
          
          return (
            <div
              key={index}
              className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                isActive 
                  ? 'border-primary bg-primary/5' 
                  : isCompleted 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-border hover:border-primary/30'
              }`}
              onClick={() => setCurrentSection(index)}
            >
              <Icon size={20} className={`mb-2 ${isActive ? 'text-primary' : isCompleted ? 'text-green-600' : 'text-muted-foreground'}`} />
              <h4 className={`text-sm font-medium ${isActive ? 'text-primary' : isCompleted ? 'text-green-600' : 'text-foreground'}`}>
                {section.title}
              </h4>
            </div>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {sections[currentSection] && (
              <>
                {(() => {
                  const Icon = sections[currentSection].icon;
                  return <Icon size={24} className="text-primary" />;
                })()}
                {sections[currentSection].title}
              </>
            )}
          </CardTitle>
          <CardDescription>{sections[currentSection]?.description}</CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Basic Information */}
          {currentSection === 0 && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={profile.age}
                    onChange={(e) => setProfile(prev => ({ ...prev, age: parseInt(e.target.value) || 0 }))}
                    placeholder="Enter your age"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Annual Income (₹)</Label>
                  <RadioGroup 
                    value={profile.income} 
                    onValueChange={(value) => setProfile(prev => ({ ...prev, income: value }))}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="below-5l" id="below-5l" />
                      <Label htmlFor="below-5l">Below ₹5 Lakhs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="5l-15l" id="5l-15l" />
                      <Label htmlFor="5l-15l">₹5-15 Lakhs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="15l-30l" id="15l-30l" />
                      <Label htmlFor="15l-30l">₹15-30 Lakhs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="above-30l" id="above-30l" />
                      <Label htmlFor="above-30l">Above ₹30 Lakhs</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tax Bracket</Label>
                <RadioGroup 
                  value={profile.taxBracket} 
                  onValueChange={(value) => setProfile(prev => ({ ...prev, taxBracket: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="nil" id="nil" />
                    <Label htmlFor="nil">No Tax (Below ₹2.5L)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="5%" id="5percent" />
                    <Label htmlFor="5percent">5% (₹2.5L - ₹5L)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="20%" id="20percent" />
                    <Label htmlFor="20percent">20% (₹5L - ₹10L)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="30%" id="30percent" />
                    <Label htmlFor="30percent">30% (Above ₹10L)</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Risk Assessment */}
          {currentSection === 1 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <Label>Risk Tolerance</Label>
                <div className="grid gap-4">
                  {riskLevels.map((risk) => (
                    <div
                      key={risk.value}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        profile.riskTolerance === risk.value 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:border-primary/30'
                      }`}
                      onClick={() => setProfile(prev => ({ ...prev, riskTolerance: risk.value }))}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{risk.label}</h4>
                          <p className="text-sm text-muted-foreground">{risk.description}</p>
                        </div>
                        <Badge variant="secondary" className={risk.color}>
                          {risk.label}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">Risk Assessment</h4>
                <p className="text-sm text-muted-foreground">
                  {profile.riskTolerance === 'conservative' && 
                    "You prefer stable investments with lower volatility. We'll focus on debt instruments, FDs, and conservative equity exposure."}
                  {profile.riskTolerance === 'moderate' && 
                    "You're comfortable with balanced risk. We'll create a diversified portfolio with mixed equity and debt allocation."}
                  {profile.riskTolerance === 'aggressive' && 
                    "You're comfortable with higher volatility for potential higher returns. We'll emphasize growth-oriented equity investments."}
                </p>
              </div>
            </div>
          )}

          {/* Investment Goals */}
          {currentSection === 2 && (
            <div className="space-y-6">
              <div>
                <Label className="text-base">Investment Goals (Select all that apply)</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Help us understand what you're investing for
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {investmentGoals.map((goal) => {
                  const Icon = goal.icon
                  const isSelected = profile.investmentGoals.includes(goal.value)
                  
                  return (
                    <div
                      key={goal.value}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        isSelected 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:border-primary/30'
                      }`}
                      onClick={() => handleGoalToggle(goal.value)}
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox 
                          checked={isSelected}
                          onCheckedChange={() => handleGoalToggle(goal.value)}
                        />
                        <Icon size={20} className={isSelected ? 'text-primary' : 'text-muted-foreground'} />
                        <span className="font-medium">{goal.label}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Experience & Timeline */}
          {currentSection === 3 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <Label>Investment Experience</Label>
                <RadioGroup 
                  value={profile.experience} 
                  onValueChange={(value) => setProfile(prev => ({ ...prev, experience: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="beginner" id="beginner" />
                    <Label htmlFor="beginner">Beginner (New to investing)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="intermediate" id="intermediate" />
                    <Label htmlFor="intermediate">Intermediate (Some experience)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="advanced" id="advanced" />
                    <Label htmlFor="advanced">Advanced (Experienced investor)</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label>Investment Timeline</Label>
                <RadioGroup 
                  value={profile.investmentHorizon} 
                  onValueChange={(value) => setProfile(prev => ({ ...prev, investmentHorizon: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="short" id="short" />
                    <Label htmlFor="short">Short-term (1-3 years)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="medium" id="medium" />
                    <Label htmlFor="medium">Medium-term (3-7 years)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="long" id="long" />
                    <Label htmlFor="long">Long-term (7+ years)</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additional-info">Additional Information (Optional)</Label>
                <Textarea
                  id="additional-info"
                  value={profile.additionalInfo}
                  onChange={(e) => setProfile(prev => ({ ...prev, additionalInfo: e.target.value }))}
                  placeholder="Any specific preferences, constraints, or additional context..."
                  rows={3}
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-6 border-t">
            <Button 
              variant="outline" 
              onClick={handleBack}
              disabled={currentSection === 0}
            >
              Back
            </Button>
            
            <Button 
              onClick={handleNext}
              disabled={!isCurrentSectionValid()}
            >
              {currentSection === sections.length - 1 ? 'Generate Strategy' : 'Next'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}